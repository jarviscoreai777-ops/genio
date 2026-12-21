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
   E-mail addresses are never written to the database.
   ========================================================= */
(function () {
  "use strict";

  const CONFIG = window.GENIO_CONFIG || {};
  const FB = CONFIG.firebase || {};
  const params = new URLSearchParams(location.search);
  const hasFirebase = !!(FB.apiKey && FB.projectId && FB.appId);
  const demoAsked = params.get("social") === "demo" || CONFIG.socialDemo === true;
  const mode = params.get("social") === "off" ? "off" : (hasFirebase ? "firebase" : (demoAsked ? "demo" : "off"));

  const MAX_TEXT = 300;
  const MAX_NAME = 40;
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
  let admin = false;
  const statCache = {};              // qid -> { at, likes, comments, liked }
  const inflight = {};

  function emit() { listeners.forEach(function (fn) { try { fn(currentUser, admin); } catch (e) { /* ignore */ } }); }
  function cleanName(n) { n = String(n || "").replace(/\s+/g, " ").trim(); return (n || "Genio reader").slice(0, MAX_NAME); }
  function err(code) { const e = new Error(code); e.code = code; return e; }

  /* Things a visitor may write. Same check runs again on the server (firestore.rules). */
  const LINK_RE = /(https?:|www\.|\.com\b|\.net\b|\.org\b|t\.me|bit\.ly|wa\.me)/i;
  function checkText(text) {
    text = String(text || "").replace(/\s+\n/g, "\n").trim();
    if (!text) throw err("empty");
    if (text.length > MAX_TEXT) throw err("too-long");
    if (LINK_RE.test(text)) throw err("no-links");
    return text;
  }

  /* =========================================================
     DEMO backend (nothing leaves the phone)
     ========================================================= */
  function demoBackend() {
    const KEY = "genio.socialdemo.v1";
    let db = { user: null, likes: {}, comments: {}, last: 0 };
    try { const raw = localStorage.getItem(KEY); if (raw) db = Object.assign(db, JSON.parse(raw)); } catch (e) { /* private mode */ }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* ignore */ } }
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
      init: function () { currentUser = db.user; admin = !!db.user; return Promise.resolve(); },
      signIn: function () {
        db.user = { uid: "me", name: "You (demo)" }; save();
        currentUser = db.user; admin = true; return wait(currentUser);
      },
      signOut: function () { db.user = null; save(); currentUser = null; admin = false; return wait(); },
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
      ban: function () { return wait(); }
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
            if (!u) { done(); return; }
            // the admin check: only the owner's account may read admin/check (see firestore.rules)
            F.getDoc(F.doc(fs, "admin", "check"))
              .then(function () { admin = true; }, function () { admin = false; })
              .then(done);
          });
          F.getRedirectResult(auth).catch(function () { /* nothing to finish */ });
        });
      });
      return loading;
    }

    function likeRef(qid, uid) { return F.doc(fs, "quotes", qid, "likes", uid); }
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
      ban: function (uid) { return load().then(function () { return F.setDoc(F.doc(fs, "banned", uid), { t: F.serverTimestamp() }); }); }
    };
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
