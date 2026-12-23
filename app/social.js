/* =========================================================
   Genio — social.js (online likes + comments)
   ---------------------------------------------------------
   Two modes:
   1. "firebase": real accounts (Google sign-in) and a shared
      database (Cloud Firestore). Turns on when the site owner
      fills GENIO_CONFIG.firebase in index.html.
   2. "demo": everything stays on this phone, with a few sample
      comments, only to show how it looks (GENIO_CONFIG.socialDemo
      = true, or ?social=demo in the address).
   If neither is set, social features stay off and the site works
   exactly as before (likes saved only on this phone).

   Data in Firestore (see firestore.rules for who may do what):
     quotes/{quoteId}/likes/{userId}      { t }
     quotes/{quoteId}/comments/{auto}     { uid, name, text, t }
     limits/{userId}                      { last }   (anti-spam: 1 comment / 30 s)
     banned/{userId}                      (blocked users; only the admin writes)
     userdata/{userId}                    { saves, likes, lang, t }   (private: only that person can read it)
     chats/{idA_idB}                      { users, by, mid, t, seen } (only the two friends can read it)
     chats/{idA_idB}/msgs/{auto}          { by, text, q?, t }         (q = id of a shared quote)
   E-mail addresses are never written to the database.
   ========================================================= */
(function () {
  "use strict";

  const CONFIG = window.GENIO_CONFIG || {};
  const FB = CONFIG.firebase || {};
  const params = new URLSearchParams(location.search);
  const hasFirebase = !!(FB.apiKey && FB.projectId && FB.appId);
  const demoAsked = params.get("social") === "demo" || CONFIG.socialDemo === true;
  const mode = params.get("social") === "off" ? "off"
    : params.get("social") === "demo" ? "demo"
    : (hasFirebase ? "firebase" : (demoAsked ? "demo" : "off"));

  const MAX_TEXT = 300;
  const MAX_NAME = 40;
  const MAX_MSG = 500;               // must match firestore.rules
  const MSG_PAGE = 30;               // messages loaded at a time
  const GAP_MS = 30 * 1000;          // must match firestore.rules
  const CACHE_MS = 60 * 1000;        // reuse counts for a minute
  const PAGE = 40;                   // comments shown per quote

  const listeners = [];
  // Genio Android app v2+ can open the phone browser for sign-in
  const nativeApp = !!(window.GenioAndroid && typeof window.GenioAndroid.openExternal === "function");
  const STATE_KEY = "genio.authstate.v1";
  function randomState() {
    const a = new Uint8Array(16); crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  let currentUser = null;            // { uid, name }
  let myProfile = null;              // { uid, name, username, bio, emoji, color }
  const EMOJIS = ["🙂", "😎", "🦁", "🦉", "🌙", "⭐", "🔥", "🌸", "📚", "🎯", "🧠", "🕊️"];
  const HANDLE_RE = /^[a-z0-9_]{3,20}$/;
  function autoHandle(name) {
    let base = String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 12);
    if (base.length < 3) base = "reader";
    return base + Math.floor(1000 + Math.random() * 9000);
  }
  function cleanBio(b) { return String(b || "").replace(/\s+/g, " ").trim().slice(0, 160); }
  let admin = false;
  const statCache = {};              // qid -> { at, likes, comments, liked }
  const inflight = {};

  function emit() { listeners.forEach(function (fn) { try { fn(currentUser, admin); } catch (e) { /* ignore */ } }); }
  function cleanName(n) { n = String(n || "").replace(/\s+/g, " ").trim(); return (n || "Genio reader").slice(0, MAX_NAME); }
  function err(code) { const e = new Error(code); e.code = code; return e; }

  /* Things a visitor may write. Same check runs again on the server (firestore.rules). */
  const LINK_RE = /(https?:|www\.|\.com\b|\.net\b|\.org\b|t\.me|bit\.ly|wa\.me)/i;
  function checkText(text, max) {
    text = String(text || "").replace(/\s+\n/g, "\n").trim();
    if (!text) throw err("empty");
    if (text.length > (max || MAX_TEXT)) throw err("too-long");
    if (LINK_RE.test(text)) throw err("no-links");
    return text;
  }

  /* =========================================================
     DEMO backend (nothing leaves the phone)
     ========================================================= */
  function demoBackend() {
    const KEY = "genio.socialdemo.v1";
    let db = { user: null, likes: {}, comments: {}, last: 0, profile: null, friends: [], incoming: ["demo-1"], outgoing: [], msgs: {}, seen: {} };
    const DEMO_PEOPLE = [
      { uid: "demo-0", name: "Rahim (demo)", username: "rahim_demo", bio: "বই আর চা ভালোবাসি।", emoji: "📚", color: 2 },
      { uid: "demo-1", name: "Nadia (demo)", username: "nadia_demo", bio: "Quotes keep me going.", emoji: "🌸", color: 5 },
      { uid: "demo-2", name: "Tanvir (demo)", username: "tanvir_demo", bio: "", emoji: "🦁", color: 8 }
    ];
    try { const raw = localStorage.getItem(KEY); if (raw) db = Object.assign(db, JSON.parse(raw)); } catch (e) { /* private mode */ }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* ignore */ } }
    function msgsOf(uid) { if (!db.msgs[uid]) db.msgs[uid] = []; return db.msgs[uid]; }
    // stable fake numbers per quote, so the demo looks alive
    function seed(qid) {
      let h = 0; for (let i = 0; i < qid.length; i++) h = (h * 31 + qid.charCodeAt(i)) >>> 0;
      return h;
    }
    const SAMPLE = [
      { name: "Rahim (demo)", text: "খুব সুন্দর কথা। আজ এটা দরকার ছিল।" },
      { name: "Nadia (demo)", text: "This one hits hard. Saving it." },
      { name: "Tanvir (demo)", text: "আমার প্রিয় উক্তিগুলোর একটা।" }
    ];
    function sampleFor(qid) {
      const s = seed(qid), n = s % 4, out = [];
      for (let i = 0; i < n; i++) {
        const c = SAMPLE[(s + i) % SAMPLE.length];
        out.push({ id: "s" + i, uid: "demo-" + i, name: c.name, text: c.text, t: Date.now() - (i + 1) * 3600e3 * ((s % 9) + 1) });
      }
      return out;
    }
    function list(qid) { if (!db.comments[qid]) db.comments[qid] = sampleFor(qid); return db.comments[qid]; }
    const wait = function (v) { return new Promise(function (r) { setTimeout(function () { r(v); }, 180); }); };

    return {
      init: function () { currentUser = db.user; admin = !!db.user; myProfile = db.profile; return Promise.resolve(); },
      signIn: function () {
        db.user = { uid: "me", name: "You (demo)" };
        if (!db.profile) db.profile = { uid: "me", name: "You (demo)", username: "you_demo", bio: "", emoji: "😎", color: 1 };
        myProfile = db.profile; save();
        currentUser = db.user; admin = true; return wait(currentUser);
      },
      signOut: function () { db.user = null; save(); currentUser = null; myProfile = null; admin = false; return wait(); },
      stats: function (qid) {
        const s = seed(qid), liked = !!(currentUser && db.likes[qid]);
        return wait({ likes: (s % 140) + (liked ? 1 : 0), comments: list(qid).length, liked: liked });
      },
      setLike: function (qid, on) { if (on) db.likes[qid] = 1; else delete db.likes[qid]; save(); return wait(); },
      comments: function (qid) { return wait(list(qid).slice().sort(function (a, b) { return b.t - a.t; })); },
      addComment: function (qid, text) {
        if (Date.now() - db.last < GAP_MS) return Promise.reject(err("too-fast"));
        const c = { id: "c" + Date.now(), uid: currentUser.uid, name: currentUser.name, text: text, t: Date.now() };
        list(qid).push(c); db.last = c.t; save(); return wait(c);
      },
      removeComment: function (qid, cid) { db.comments[qid] = list(qid).filter(function (c) { return c.id !== cid; }); save(); return wait(); },
      getProfile: function (uid) {
        if (currentUser && uid === currentUser.uid) return wait(myProfile);
        const p = DEMO_PEOPLE.filter(function (x) { return x.uid === uid; })[0];
        return wait(p || null);
      },
      saveProfile: function (p) { p.uid = currentUser.uid; db.profile = p; myProfile = p; currentUser.name = p.name; save(); return wait(); },
      search: function (text) {
        const q = text.toLowerCase().replace(/^@/, "");
        return wait(DEMO_PEOPLE.filter(function (x) { return x.name.toLowerCase().indexOf(q) === 0 || x.username.indexOf(q) === 0; }));
      },
      friendsData: function () {
        const pick = function (ids) { return DEMO_PEOPLE.filter(function (x) { return ids.indexOf(x.uid) !== -1; }); };
        return wait({ friends: pick(db.friends), incoming: pick(db.incoming), outgoing: pick(db.outgoing) });
      },
      sendRequest: function (uid) { db.outgoing.push(uid); save(); return wait(); },
      cancelRequest: function (uid) { db.outgoing = db.outgoing.filter(function (x) { return x !== uid; }); save(); return wait(); },
      decline: function (uid) { db.incoming = db.incoming.filter(function (x) { return x !== uid; }); save(); return wait(); },
      accept: function (uid) { db.incoming = db.incoming.filter(function (x) { return x !== uid; }); db.friends.push(uid); save(); return wait(); },
      unfriend: function (uid) { db.friends = db.friends.filter(function (x) { return x !== uid; }); save(); return wait(); },
      ban: function () { return wait(); },
      sendMessage: function (uid, text, q) {
        const list = msgsOf(uid), m = { id: "m" + Date.now(), by: "me", text: text, q: q, t: Date.now() };
        list.push(m); save();
        setTimeout(function () { list.push({ id: "r" + Date.now(), by: uid, text: "👍 (demo)", q: "", t: Date.now() }); save(); }, 2500);
        return wait();
      },
      messages: function (uid, opt) {
        const list = msgsOf(uid);
        if (opt.after) return wait(list.filter(function (m) { return m.t > opt.after.t; }));
        const old = opt.before ? list.filter(function (m) { return m.t < opt.before.t; }) : list;
        return wait(old.slice(-MSG_PAGE));
      },
      removeMessage: function (uid, id) { db.msgs[uid] = msgsOf(uid).filter(function (m) { return m.id !== id; }); save(); return wait(); },
      chats: function () {
        return wait(Object.keys(db.msgs).filter(function (u) { return db.msgs[u].length; }).map(function (u) {
          const m = db.msgs[u][db.msgs[u].length - 1];
          return { uid: u, t: m.t, unread: m.by !== "me" && m.t > (db.seen[u] || 0) };
        }));
      },
      markSeen: function (uid) { db.seen[uid] = Date.now(); save(); return wait(); },
      getUserData: function () { return wait(db.userdata || null); },
      setUserData: function (uid, d) { db.userdata = d; save(); return wait(); }
    };
  }

  /* =========================================================
     FIREBASE backend
     ========================================================= */
  function firebaseBackend() {
    let F = null, auth = null, fs = null, loading = null;

    function load() {
      if (loading) return loading;
      loading = import(new URL("vendor/firebase.js", document.baseURI).href).then(function (mod) {
        F = mod;
        const app = F.initializeApp({ apiKey: FB.apiKey, authDomain: FB.authDomain, projectId: FB.projectId, appId: FB.appId });
        auth = F.initializeAuth(app, {
          persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence],
          popupRedirectResolver: F.browserPopupRedirectResolver
        });
        fs = F.getFirestore(app);
        if (CONFIG.firebaseEmulator) {
          // only for testing on a computer
          F.connectAuthEmulator(auth, "http://" + CONFIG.firebaseEmulator.auth, { disableWarnings: true });
          const h = CONFIG.firebaseEmulator.firestore.split(":");
          F.connectFirestoreEmulator(fs, h[0], Number(h[1]));
        }
        return new Promise(function (resolve) {
          let first = true;
          F.onAuthStateChanged(auth, function (u) {
            currentUser = u ? { uid: u.uid, name: cleanName(u.displayName) } : null;
            admin = false;
            Object.keys(statCache).forEach(function (k) { delete statCache[k]; });
            const done = function () { emit(); if (first) { first = false; resolve(); } };
            myProfile = null;
            if (!u) { done(); return; }
            // the admin check: only the owner's account may read admin/check (see firestore.rules)
            F.getDoc(F.doc(fs, "admin", "check"))
              .then(function () { admin = true; }, function () { admin = false; })
              .then(function () { return ensureProfile(u).catch(function () { /* offline */ }); })
              .then(done);
          });
          F.getRedirectResult(auth).catch(function () { /* nothing to finish */ });
        });
      });
      return loading;
    }

    function profFrom(snap) {
      if (!snap.exists()) return null;
      const x = snap.data();
      return { uid: snap.id, name: x.name, username: x.username, bio: x.bio || "", emoji: x.emoji || "🙂", color: x.color || 0 };
    }
    function writeProfile(p, oldHandle) {
      const batch = F.writeBatch(fs);
      batch.set(F.doc(fs, "profiles", currentUser.uid), {
        name: p.name, nameLower: p.name.toLowerCase(), username: p.username, bio: p.bio,
        emoji: p.emoji, color: p.color, t: F.serverTimestamp()
      });
      if (p.username !== oldHandle) {
        batch.set(F.doc(fs, "usernames", p.username), { uid: currentUser.uid });
        if (oldHandle) batch.delete(F.doc(fs, "usernames", oldHandle));
      }
      return batch.commit();
    }
    // first sign-in: make a profile with a free username, so friends can find this person
    function ensureProfile(u) {
      return F.getDoc(F.doc(fs, "profiles", u.uid)).then(function (snap) {
        const have = profFrom(snap);
        if (have) { myProfile = have; currentUser.name = have.name; return; }
        const p = { name: cleanName(u.displayName), username: "", bio: "", emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)], color: Math.floor(Math.random() * 12) };
        let tries = 0;
        const attempt = function () {
          p.username = autoHandle(p.name);
          return writeProfile(p, null).then(function () { p.uid = u.uid; myProfile = p; }, function (e) {
            if (++tries < 3) return attempt();
            throw e;
          });
        };
        return attempt();
      });
    }
    function prefixQuery(field, text) {
      return F.query(F.collection(fs, "profiles"), F.where(field, ">=", text), F.where(field, "<=", text + "\uf8ff"), F.orderBy(field), F.limit(10));
    }
    function profilesOf(uids) {
      return Promise.all(uids.map(function (id) { return F.getDoc(F.doc(fs, "profiles", id)).then(profFrom, function () { return null; }); }))
        .then(function (list) { return list.map(function (p, i) { return p || { uid: uids[i], name: "Genio reader", username: "", bio: "", emoji: "🙂", color: 0 }; }); });
    }

    function likeRef(qid, uid) { return F.doc(fs, "quotes", qid, "likes", uid); }
    function chatRef(uid) { return F.doc(fs, "chats", [currentUser.uid, uid].sort().join("_")); }
    function msgFrom(d) {
      const x = d.data();
      return { id: d.id, by: x.by, text: x.text || "", q: x.q || "", ts: x.t, t: x.t && x.t.toMillis ? x.t.toMillis() : Date.now() };
    }
    function commentsCol(qid) { return F.collection(fs, "quotes", qid, "comments"); }

    return {
      init: load,
      signIn: function () {
        if (nativeApp) {
          // Android app: Google blocks sign-in inside the app, so sign in in the phone's
          // browser (auth.html), which sends the Google token back with a genio://auth link.
          const st = randomState();
          try { localStorage.setItem(STATE_KEY, st); } catch (e) { /* ignore */ }
          window.GenioAndroid.openExternal(new URL("auth.html#s=" + st, document.baseURI).href);
          return Promise.reject(err("browser"));
        }
        return load().then(function () {
          const provider = new F.GoogleAuthProvider();
          provider.setCustomParameters({ prompt: "select_account" });
          return F.signInWithPopup(auth, provider).catch(function (e) {
            const code = e && e.code || "";
            if (window.console) console.warn("Genio sign-in:", code, e && e.message);
            if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment" || code === "auth/web-storage-unsupported") {
              return F.signInWithRedirect(auth, provider);
            }
            if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") throw err("cancelled");
            if (code === "auth/unauthorized-domain") throw err("domain");
            throw e;
          });
        });
      },
      nativeAuth: function (url) {
        const h = String(url || "").split("#")[1] || "";
        const p = new URLSearchParams(h);
        let want = "";
        try { want = localStorage.getItem(STATE_KEY) || ""; localStorage.removeItem(STATE_KEY); } catch (e) { /* ignore */ }
        // only accept the answer to a sign-in that this app started
        if (!want || p.get("s") !== want || !p.get("id_token")) return Promise.reject(err("state"));
        return load().then(function () {
          return F.signInWithCredential(auth, F.GoogleAuthProvider.credential(p.get("id_token")));
        });
      },
      signOut: function () { return load().then(function () { return F.signOut(auth); }); },
      stats: function (qid) {
        return load().then(function () {
          const likesQ = F.collection(fs, "quotes", qid, "likes");
          return Promise.all([
            F.getCount(likesQ),
            F.getCount(commentsCol(qid)),
            currentUser ? F.getDoc(likeRef(qid, currentUser.uid)) : Promise.resolve(null)
          ]).then(function (r) {
            return { likes: r[0].data().count, comments: r[1].data().count, liked: !!(r[2] && r[2].exists()) };
          });
        });
      },
      setLike: function (qid, on) {
        return load().then(function () {
          const ref = likeRef(qid, currentUser.uid);
          return on ? F.setDoc(ref, { t: F.serverTimestamp() }) : F.deleteDoc(ref);
        });
      },
      comments: function (qid) {
        return load().then(function () {
          return F.getDocs(F.query(commentsCol(qid), F.orderBy("t", "desc"), F.limit(PAGE)));
        }).then(function (snap) {
          return snap.docs.map(function (d) {
            const x = d.data();
            return { id: d.id, uid: x.uid, name: x.name, text: x.text, t: x.t && x.t.toMillis ? x.t.toMillis() : Date.now() };
          });
        });
      },
      addComment: function (qid, text) {
        return load().then(function () {
          const ref = F.doc(commentsCol(qid));
          const batch = F.writeBatch(fs);
          batch.set(ref, { uid: currentUser.uid, name: currentUser.name, text: text, t: F.serverTimestamp() });
          batch.set(F.doc(fs, "limits", currentUser.uid), { last: F.serverTimestamp() });
          return batch.commit().then(function () {
            return { id: ref.id, uid: currentUser.uid, name: currentUser.name, text: text, t: Date.now() };
          });
        });
      },
      removeComment: function (qid, cid) { return load().then(function () { return F.deleteDoc(F.doc(commentsCol(qid), cid)); }); },
      getProfile: function (uid) { return load().then(function () { return F.getDoc(F.doc(fs, "profiles", uid)); }).then(profFrom); },
      saveProfile: function (p) {
        return load().then(function () {
          const old = myProfile ? myProfile.username : null;
          const go = function () { return writeProfile(p, old).then(function () { p.uid = currentUser.uid; myProfile = p; currentUser.name = p.name; }); };
          if (p.username === old) return go();
          return F.getDoc(F.doc(fs, "usernames", p.username)).then(function (snap) {
            if (snap.exists() && snap.data().uid !== currentUser.uid) throw err("taken");
            return go();
          });
        });
      },
      search: function (text) {
        return load().then(function () {
          const q = text.toLowerCase();
          const byHandle = F.getDocs(prefixQuery("username", q.replace(/^@/, "")));
          const byName = q.charAt(0) === "@" ? Promise.resolve({ docs: [] }) : F.getDocs(prefixQuery("nameLower", q));
          return Promise.all([byHandle, byName]);
        }).then(function (r) {
          const seen = {}, out = [];
          r[0].docs.concat(r[1].docs).forEach(function (d) { if (!seen[d.id]) { seen[d.id] = 1; out.push(profFrom(d)); } });
          return out;
        });
      },
      friendsData: function () {
        return load().then(function () {
          const me = currentUser.uid;
          return Promise.all([
            F.getDocs(F.collection(fs, "friends", me, "list")),
            F.getDocs(F.query(F.collection(fs, "requests"), F.where("to", "==", me))),
            F.getDocs(F.query(F.collection(fs, "requests"), F.where("from", "==", me)))
          ]);
        }).then(function (r) {
          const fr = r[0].docs.map(function (d) { return d.id; });
          const inc = r[1].docs.map(function (d) { return d.data().from; });
          const out = r[2].docs.map(function (d) { return d.data().to; });
          return Promise.all([profilesOf(fr), profilesOf(inc), profilesOf(out)]);
        }).then(function (r) { return { friends: r[0], incoming: r[1], outgoing: r[2] }; });
      },
      sendRequest: function (uid) { return load().then(function () { const me = currentUser.uid; return F.setDoc(F.doc(fs, "requests", me + "_" + uid), { from: me, to: uid, t: F.serverTimestamp() }); }); },
      cancelRequest: function (uid) { return load().then(function () { return F.deleteDoc(F.doc(fs, "requests", currentUser.uid + "_" + uid)); }); },
      decline: function (uid) { return load().then(function () { return F.deleteDoc(F.doc(fs, "requests", uid + "_" + currentUser.uid)); }); },
      accept: function (uid) {
        return load().then(function () {
          const me = currentUser.uid, b = F.writeBatch(fs);
          b.set(F.doc(fs, "friends", me, "list", uid), { t: F.serverTimestamp() });
          b.set(F.doc(fs, "friends", uid, "list", me), { t: F.serverTimestamp() });
          b.delete(F.doc(fs, "requests", uid + "_" + me));
          return b.commit();
        });
      },
      unfriend: function (uid) {
        return load().then(function () {
          const me = currentUser.uid, b = F.writeBatch(fs);
          b.delete(F.doc(fs, "friends", me, "list", uid));
          b.delete(F.doc(fs, "friends", uid, "list", me));
          return b.commit();
        });
      },
      ban: function (uid) { return load().then(function () { return F.setDoc(F.doc(fs, "banned", uid), { t: F.serverTimestamp() }); }); },
      // a message and its chat document are written together (firestore.rules checks the pair)
      sendMessage: function (uid, text, q) {
        return load().then(function () {
          const chat = chatRef(uid), ref = F.doc(F.collection(chat, "msgs")), b = F.writeBatch(fs);
          const m = { by: currentUser.uid, text: text, t: F.serverTimestamp() };
          if (q) m.q = q;
          b.set(ref, m);
          b.set(chat, { users: [currentUser.uid, uid].sort(), by: currentUser.uid, mid: ref.id, t: F.serverTimestamp() }, { merge: true });
          return b.commit();
        });
      },
      // opt.after / opt.before = a message already on screen; result is always oldest first
      messages: function (uid, opt) {
        return load().then(function () {
          const col = F.collection(chatRef(uid), "msgs");
          if (opt.after) return F.getDocs(F.query(col, F.where("t", ">", opt.after.ts), F.orderBy("t")));
          return F.getDocs(opt.before
            ? F.query(col, F.where("t", "<", opt.before.ts), F.orderBy("t", "desc"), F.limit(MSG_PAGE))
            : F.query(col, F.orderBy("t", "desc"), F.limit(MSG_PAGE)));
        }).then(function (snap) {
          const list = snap.docs.map(msgFrom);
          return opt.after ? list : list.reverse();
        });
      },
      removeMessage: function (uid, id) { return load().then(function () { return F.deleteDoc(F.doc(chatRef(uid), "msgs", id)); }); },
      chats: function () {
        return load().then(function () {
          return F.getDocs(F.query(F.collection(fs, "chats"), F.where("users", "array-contains", currentUser.uid)));
        }).then(function (snap) {
          const me = currentUser.uid, ms = function (v) { return v && v.toMillis ? v.toMillis() : 0; };
          return snap.docs.map(function (d) {
            const x = d.data();
            return { uid: x.users[0] === me ? x.users[1] : x.users[0], t: ms(x.t), unread: x.by !== me && ms(x.t) > ms(x.seen && x.seen[me]) };
          });
        });
      },
      markSeen: function (uid) {
        return load().then(function () {
          const seen = {}; seen[currentUser.uid] = F.serverTimestamp();
          return F.setDoc(chatRef(uid), { seen: seen }, { merge: true });
        });
      },
      getUserData: function (uid) {
        return load().then(function () { return F.getDoc(F.doc(fs, "userdata", uid)); })
          .then(function (snap) { return snap.exists() ? snap.data() : null; });
      },
      setUserData: function (uid, d) {
        return load().then(function () {
          return F.setDoc(F.doc(fs, "userdata", uid), { saves: d.saves, likes: d.likes, lang: d.lang, t: F.serverTimestamp() });
        });
      }
    };
  }

  /* =========================================================
     Account copy of saved quotes, liked quotes and language, so
     they come back after a reinstall or on a new phone.
     SYNC_KEY remembers what this phone and the account last agreed
     on. Comparing with it tells "saved here since then" apart from
     "removed on another phone", also after being offline.
     ========================================================= */
  const SYNC_KEY = "genio.sync.v1";
  const MAX_SYNC = 3000;             // must match firestore.rules
  function listOf(v) { return Array.isArray(v) ? v.filter(function (x) { return typeof x === "string"; }) : []; }
  function minus(a, b) { return a.filter(function (x) { return b.indexOf(x) === -1; }); }
  /** cloud list + what was added on this phone - what was removed on this phone */
  function mergeList(base, local, cloud, keepRemoved) {
    const removed = keepRemoved ? [] : minus(base, local);
    const out = minus(cloud, removed);
    return out.concat(minus(minus(local, base), out)).slice(-MAX_SYNC);
  }
  function sameList(a, b) { return a.length === b.length && minus(a, b).length === 0; }
  function readSync() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(SYNC_KEY) || "null"); } catch (e) { /* ignore */ }
    d = d || {};
    return { uid: String(d.uid || ""), saves: listOf(d.saves), likes: listOf(d.likes) };
  }
  let syncing = null, syncAgain = false;

  /** store = { get(): {saves, likes, lang}, set({saves, likes, lang}) }. Resolves with how many saves came back. */
  function syncOnce(store) {
    const uid = currentUser.uid, base = readSync(), before = store.get();
    const other = !!base.uid && base.uid !== uid;     // someone else used this phone before
    return backend.getUserData(uid).then(function (d) {
      const cloud = { saves: listOf(d && d.saves), likes: listOf(d && d.likes), lang: d && typeof d.lang === "string" ? d.lang : "" };
      const next = {
        saves: mergeList(base.saves, before.saves, cloud.saves, other),
        likes: mergeList(base.likes, before.likes, cloud.likes, other),
        lang: before.lang || cloud.lang
      };
      const same = d && sameList(next.saves, cloud.saves) && sameList(next.likes, cloud.likes) && next.lang === cloud.lang;
      return (same ? Promise.resolve() : backend.setUserData(uid, next)).then(function () {
        if (!currentUser || currentUser.uid !== uid) return 0;    // signed out meanwhile
        // keep anything tapped while the network was busy
        const now = store.get();
        const saves = mergeList(before.saves, now.saves, next.saves), likes = mergeList(before.likes, now.likes, next.likes);
        if (!sameList(saves, next.saves) || !sameList(likes, next.likes) || (now.lang || next.lang) !== next.lang) syncAgain = true;
        try { localStorage.setItem(SYNC_KEY, JSON.stringify({ uid: uid, saves: next.saves, likes: next.likes })); } catch (e) { /* ignore */ }
        store.set({ saves: saves, likes: likes, lang: now.lang || next.lang });
        return minus(saves, now.saves).length;
      });
    });
  }
  function sync(store) {
    if (!backend || !currentUser) return Promise.resolve(0);
    if (syncing) { syncAgain = true; return syncing; }
    syncAgain = false;
    syncing = syncOnce(store).then(function (n) {
      syncing = null;
      return syncAgain ? sync(store).then(function (m) { return n + m; }) : n;
    }, function (e) { syncing = null; throw e; });
    return syncing;
  }

  /* =========================================================
     Public API used by script.js
     ========================================================= */
  const backend = mode === "firebase" ? firebaseBackend() : (mode === "demo" ? demoBackend() : null);
  let lastSent = 0;

  function friendly(e, commenting) {
    const code = e && e.code || "";
    if (code === "permission-denied" || code === "firestore/permission-denied") {
      // a comment soon after the last one is most likely the 30-second limit
      return Promise.reject(err(commenting && Date.now() - lastSent < GAP_MS * 2 ? "too-fast" : "denied"));
    }
    return Promise.reject(e && e.code ? e : err("network"));
  }

  window.GenioSocial = {
    mode: mode,
    enabled: !!backend,
    isDemo: mode === "demo",
    MAX_TEXT: MAX_TEXT,
    /** In the Android app (WebView) Google does not allow sign-in. */
    canSignIn: !window.GenioAndroid || nativeApp,
    init: function () { return backend ? backend.init().then(emit) : Promise.resolve(); },
    user: function () { return currentUser; },
    isAdmin: function () { return admin; },
    onChange: function (fn) { listeners.push(fn); },
    signIn: function () {
      if (!backend) return Promise.reject(err("off"));
      if (!this.canSignIn) return Promise.reject(err("app"));
      return backend.signIn().then(function () { emit(); });
    },
    signOut: function () { return backend ? backend.signOut().then(emit) : Promise.resolve(); },
    /** { likes, comments, liked } for one quote (cached for a minute). */
    stats: function (qid, fresh) {
      if (!backend) return Promise.reject(err("off"));
      const c = statCache[qid];
      if (!fresh && c && Date.now() - c.at < CACHE_MS) return Promise.resolve(c);
      if (inflight[qid]) return inflight[qid];
      inflight[qid] = backend.stats(qid).then(function (s) {
        s.at = Date.now(); statCache[qid] = s; delete inflight[qid]; return s;
      }, function (e) { delete inflight[qid]; throw e; });
      return inflight[qid];
    },
    cached: function (qid) { return statCache[qid] || null; },
    /** Like/unlike. Resolves with the new { likes, liked }. */
    toggleLike: function (qid) {
      if (!currentUser) return Promise.reject(err("signin"));
      const c = statCache[qid] || { likes: 0, comments: 0, liked: false, at: 0 };
      const on = !c.liked;
      // show the change at once, undo if the server says no
      const next = { likes: Math.max(0, c.likes + (on ? 1 : -1)), comments: c.comments, liked: on, at: Date.now() };
      statCache[qid] = next;
      return backend.setLike(qid, on).then(function () { return next; }, function (e) { statCache[qid] = c; return friendly(e); });
    },
    comments: function (qid) { return backend ? backend.comments(qid).catch(friendly) : Promise.resolve([]); },
    addComment: function (qid, raw) {
      if (!currentUser) return Promise.reject(err("signin"));
      let text;
      try { text = checkText(raw); } catch (e) { return Promise.reject(e); }
      if (Date.now() - lastSent < GAP_MS) return Promise.reject(err("too-fast"));
      return backend.addComment(qid, text).then(function (c) {
        lastSent = Date.now();
        const s = statCache[qid]; if (s) s.comments += 1;
        return c;
      }, function (e) { return friendly(e, true); });
    },
    removeComment: function (qid, cid) {
      return backend.removeComment(qid, cid).then(function () {
        const s = statCache[qid]; if (s) s.comments = Math.max(0, s.comments - 1);
      }, friendly);
    },
    /** Bring this phone and the account to the same saved quotes, likes and language. */
    sync: sync,
    EMOJIS: EMOJIS,
    profile: function () { return myProfile; },
    getProfile: function (uid) { return backend.getProfile(uid).catch(friendly); },
    /** Save my profile. Throws codes: bad-name, bad-handle, taken, no-links. */
    saveProfile: function (p) {
      if (!currentUser) return Promise.reject(err("signin"));
      const clean = {
        name: cleanName(p.name), username: String(p.username || "").toLowerCase().trim().replace(/^@/, ""),
        bio: cleanBio(p.bio), emoji: EMOJIS.indexOf(p.emoji) !== -1 ? p.emoji : "🙂", color: Math.max(0, Math.min(11, p.color | 0))
      };
      if (!String(p.name || "").trim()) return Promise.reject(err("bad-name"));
      if (!HANDLE_RE.test(clean.username)) return Promise.reject(err("bad-handle"));
      if (LINK_RE.test(clean.bio)) return Promise.reject(err("no-links"));
      return backend.saveProfile(clean).then(function () { emit(); return myProfile; }, function (e) { return e && e.code === "taken" ? Promise.reject(e) : friendly(e); });
    },
    search: function (text) {
      text = String(text || "").trim();
      if (text.replace(/^@/, "").length < 2) return Promise.resolve([]);
      const me = currentUser && currentUser.uid;
      return backend.search(text).then(function (list) { return list.filter(function (p) { return p.uid !== me; }); }, friendly);
    },
    friendsData: function () { return currentUser ? backend.friendsData().catch(friendly) : Promise.reject(err("signin")); },
    sendRequest: function (uid) { return backend.sendRequest(uid).catch(friendly); },
    cancelRequest: function (uid) { return backend.cancelRequest(uid).catch(friendly); },
    accept: function (uid) { return backend.accept(uid).catch(friendly); },
    decline: function (uid) { return backend.decline(uid).catch(friendly); },
    unfriend: function (uid) { return backend.unfriend(uid).catch(friendly); },
    MAX_MSG: MAX_MSG,
    MSG_PAGE: MSG_PAGE,
    /** Send text and/or a quote id to a friend. */
    sendMessage: function (uid, raw, qid) {
      if (!currentUser) return Promise.reject(err("signin"));
      let text = "";
      try { if (raw || !qid) text = checkText(raw, MAX_MSG); } catch (e) { return Promise.reject(e); }
      return backend.sendMessage(uid, text, qid || "").catch(friendly);
    },
    messages: function (uid, opt) { return currentUser ? backend.messages(uid, opt || {}).catch(friendly) : Promise.reject(err("signin")); },
    removeMessage: function (uid, id) { return backend.removeMessage(uid, id).catch(friendly); },
    /** [{ uid, t, unread }] */
    chats: function () { return currentUser ? backend.chats().catch(friendly) : Promise.reject(err("signin")); },
    markSeen: function (uid) { return currentUser ? backend.markSeen(uid).catch(friendly) : Promise.reject(err("signin")); },
    /** Called by the Android app when genio://auth#... opens it. */
    nativeAuth: function (url) {
      if (!backend || !backend.nativeAuth) return Promise.reject(err("off"));
      return backend.nativeAuth(url).then(function () { emit(); return currentUser; });
    },
    ban: function (uid) { return admin ? backend.ban(uid).catch(friendly) : Promise.reject(err("denied")); }
  };

  // hook for the Android app (see genio-apk): genio://auth#s=...&id_token=...
  window.genioNativeAuth = function (url) {
    window.GenioSocial.nativeAuth(url).then(function (u) {
      if (u && window.GenioSocial.onNativeSignIn) window.GenioSocial.onNativeSignIn(u);
    }, function () {
      if (window.GenioSocial.onNativeSignIn) window.GenioSocial.onNativeSignIn(null);
    });
  };
})();
