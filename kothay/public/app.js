// Everything here is an extra: search, pages and forms also work without it
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

function locate(button, say, done) {
  if (!navigator.geolocation) return say("এই ব্রাউজারে লোকেশন পাওয়া যায় না। জায়গার নাম লিখে খুঁজুন।");
  button.classList.add("busy");
  say("লোকেশন খোঁজা হচ্ছে…");
  navigator.geolocation.getCurrentPosition(
    (p) => { button.classList.remove("busy"); say(""); done(p.coords); },
    (e) => {
      button.classList.remove("busy");
      say(e.code === 1 ? "লোকেশনের অনুমতি দেওয়া হয়নি। জায়গার নাম লিখে খুঁজুন।" : "লোকেশন পাওয়া যায়নি। জায়গার নাম লিখে খুঁজুন।");
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
  );
}

/* Search */
const form = $("[data-search]");
if (form) {
  const finding = $("[data-finding]");
  let cancelled = false;
  const close = () => finding.open && finding.close();
  $("[data-cancel]", finding).addEventListener("click", close);
  finding.addEventListener("close", () => (cancelled = true));
  addEventListener("pagehide", close);
  $("[data-near]").addEventListener("click", (e) => {
    cancelled = false;
    if (navigator.geolocation) finding.showModal();
    locate(e.currentTarget, (t) => {
      if (cancelled || t.endsWith("…")) return; // the radar already says it is looking
      $("[data-near-msg]").textContent = t;
      if (t) close();
    }, ({ latitude, longitude }) => {
      if (cancelled) return;
      // Three decimals is about 100 metres: enough to sort by distance
      location.href = `/search?type=${form.elements.type.value}&lat=${latitude.toFixed(3)}&lng=${longitude.toFixed(3)}`;
    });
  });
}

/* The sum of the chosen plan and time */
const total = $("[data-total]");
if (total) {
  const sums = JSON.parse(total.dataset.total), of = total.closest("form"), show = () => {
    const sum = sums[of.elements.plan.value]?.[of.elements.months.value];
    total.hidden = !sum;
    $("b", total).textContent = sum || "";
  };
  of.addEventListener("change", show);
  show();
}

/* One food: the near ones first */
$("[data-closer]")?.addEventListener("click", (e) => locate(e.currentTarget, (t) => ($("[data-closer-msg]").textContent = t.replace(" জায়গার নাম লিখে খুঁজুন।", "")), ({ latitude, longitude }) => {
  location.href = `${location.pathname}?lat=${latitude.toFixed(3)}&lng=${longitude.toFixed(3)}`;
}));

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* The map: a bus drives to the chosen district. Until the visitor does something, it tours the country once. */
const map = $("[data-map]");
if (map) {
  const input = $("#q"), tag = $("[data-tag]"), pin = $(".pin", map), route = $(".route", map), bus = $(".bus", map);
  const dots = $$(".dot", map);
  const dotOf = (slug) => dots.find((d) => d.dataset.d === slug);
  const at = (dot) => [+dot.dataset.x, +dot.dataset.y];
  const names = new Map();
  $$("#places option").forEach((o) => names.set(o.textContent.toLowerCase(), o.value));
  const firstHint = input.placeholder;
  let on = dotOf("dhaka"), trip = 0, touring = !calm;

  const label = (dot) => {
    tag.textContent = dot.dataset.n;
    const v = map.viewBox.baseVal, [x, y] = at(dot);
    tag.style.left = `${((x - v.x) / v.width) * 100}%`;
    tag.style.top = `${((y - v.y) / v.height) * 100}%`;
  };
  const arrive = (dot) => {
    bus.classList.remove("go");
    dot.classList.add("on");
    pin.setAttribute("transform", `translate(${at(dot)})`);
    pin.classList.remove("away", "go");
    pin.getBoundingClientRect(); // restarts the drop
    pin.classList.add("go");
    label(dot);
  };

  // Resolves when the bus is there, or never if another trip replaces this one
  const travel = (dot) => new Promise((done) => {
    if (dot === on) return done();
    const mine = ++trip, [x0, y0] = at(on), [x, y] = at(dot);
    on.classList.remove("on");
    on = dot;
    // Always bends upwards, so the bus never drives on its roof
    const bend = x > x0 ? 0.22 : -0.22;
    route.setAttribute("d", `M${x0} ${y0}Q${(x0 + x) / 2 + (y - y0) * bend} ${(y0 + y) / 2 - (x - x0) * bend} ${x} ${y}`);
    if (calm) { route.style.strokeDashoffset = 0; arrive(dot); return done(); }
    pin.classList.add("away");
    tag.textContent = "";
    bus.classList.add("go");
    const length = route.getTotalLength(), time = Math.min(1700, 600 + length * 3.2);
    let began;
    const step = (t) => {
      if (mine !== trip || !map.isConnected) return;
      began ??= t;
      const k = Math.min(1, (t - began) / time), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      const p = route.getPointAtLength(length * e);
      route.style.strokeDashoffset = 1 - e;
      bus.setAttribute("transform", `translate(${p.x} ${p.y - Math.abs(Math.sin(t / 70)) * 1.6}) scale(${x < x0 ? -1 : 1} 1)`);
      if (k < 1) return requestAnimationFrame(step);
      arrive(dot);
      done();
    };
    requestAnimationFrame(step);
  });

  const stopTour = () => { touring = false; input.placeholder = firstHint; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const tour = async () => {
    await wait(2300);
    for (const slug of ["coxs-bazar", "sylhet", "rajshahi", "khulna", "bandarban", "rangpur", "dhaka"]) {
      if (!touring || !map.isConnected) return;
      await travel(dotOf(slug));
      if (!touring) return;
      input.placeholder = `যেমন: ${on.dataset.n}`;
      await wait(1400);
    }
    stopTour();
  };

  // On a phone the map is below the search box: nothing plays until it is on screen
  map.classList.add("wait");
  new IntersectionObserver((seen, io) => {
    if (!seen.at(-1).isIntersecting) return;
    io.disconnect();
    map.classList.remove("wait");
    if (touring) tour();
  }, { threshold: 0.5 }).observe(map);

  dots.forEach((dot) => {
    dot.addEventListener("click", () => { stopTour(); travel(dot); input.value = dot.dataset.n; input.focus({ preventScroll: true }); });
    dot.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { stopTour(); label(dot); } });
    dot.addEventListener("pointerleave", () => { if (!touring) label(on); });
  });
  const typed = () => {
    const t = input.value.trim().normalize("NFC");
    const bn = (names.get(t.toLowerCase()) || t).normalize("NFC");
    const dot = dots.find((d) => d.dataset.n.normalize("NFC") === bn);
    if (dot) travel(dot);
  };
  input.addEventListener("focus", stopTour);
  input.addEventListener("input", typed);
  if (input.value) { stopTour(); typed(); }
}

/* Lists: cards already on screen stay put, the ones below come up as they are reached */
if (!calm) {
  const io = new IntersectionObserver((seen) => {
    seen.filter((s) => s.isIntersecting).forEach((s, i) => {
      s.target.style.animationDelay = `${i * 90}ms`;
      s.target.classList.replace("below", "rise");
      io.unobserve(s.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".card, .plan").forEach((c) => {
    if (c.getBoundingClientRect().top > innerHeight) c.classList.add("below");
    else c.classList.add("rise");
    io.observe(c);
  });
}

/* Pins on the small maps move only while they are on screen */
const pins = new IntersectionObserver((seen) => seen.forEach((s) => s.target.classList.toggle("off", !s.isIntersecting)), { threshold: 0.3 });
$$(".cover").forEach((c) => { c.classList.add("off"); pins.observe(c); });

/* The picture of the pressed card grows into the picture of its page */
$$(".card a").forEach((a) => a.addEventListener("click", () => {
  $$(".pic").forEach((p) => (p.style.viewTransitionName = ""));
  $(".pic", a).style.viewTransitionName = "photo";
}));

/* Views and contacts, for the owner's numbers */
const hit = $("[data-hit]");
if (hit?.dataset.hit) {
  const send = (kind) => fetch("/api/hit", { method: "POST", keepalive: true, body: JSON.stringify({ id: +hit.dataset.hit, kind }) }).catch(() => {});
  send("view");
  $$("[data-contact]", hit).forEach((a) => a.addEventListener("click", () => send("contact")));
}

/* How far the place is, live while the page is seen. The visitor's location stays in this phone */
const way = $("[data-way]");
if (way && navigator.geolocation) {
  const map = $("svg", way), [lat, lng] = way.dataset.way.split(",").map(Number), rad = Math.PI / 180, PER_KM = 0.898; // units of the drawing in a kilometre
  const bn = (n) => n.toLocaleString("bn-BD", { maximumFractionDigits: 1 });
  const words = (km) => (km < 0.95 ? `${bn(Math.max(50, Math.round(km * 20) * 50))} মিটার` : `${bn(km < 10 ? Math.round(km * 10) / 10 : Math.round(km))} কিমি`);
  const say = (t) => { if ($("[data-way-say]").textContent !== t) $("[data-way-say]").textContent = t; };
  const set = (s, all) => Object.entries(all).forEach(([k, v]) => $(s, map).setAttribute(k, v));
  const to = [(lng - 87.9) * 91.3, (26.75 - lat) * 100];
  let watch = null, last = null, run = 0, eye = map.getAttribute("viewBox").split(" ").map(Number);

  // eye is the part of the drawing that is seen: x, y, width, height. Marks keep their size on the screen
  function put(from, acc) {
    const u = eye[2] / map.clientWidth, [mx, my] = from, up = to[1] > my;
    map.setAttribute("viewBox", eye.join(" "));
    map.style.setProperty("--u", u);
    $(".towns", map).classList.toggle("far", u > 0.8 || u < 0.1);
    set(".here", { transform: `translate(${to}) scale(${u})` });
    set(".me", { transform: `translate(${from}) scale(${u})` });
    set("line", { x1: mx, y1: my, x2: to[0], y2: to[1] });
    set(".blur", { cx: mx, cy: my, r: (acc / 1000) * PER_KM });
    const ring = [200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.2].find((k) => k * PER_KM < eye[3] * 0.4) || 0.1, r = ring * PER_KM;
    set(".ring", { cx: mx, cy: my, r });
    set(".size", { transform: `translate(${mx} ${(up && my - r > eye[1] + 14 * u ? my - r : my + r) + 4 * u}) scale(${u})` });
    $(".size", map).textContent = ring < 1 ? `${bn(ring * 1000)} মিটার` : `${bn(ring)} কিমি`;
    way.classList.toggle("beside", Math.hypot(to[0] - mx, to[1] - my) < 60 * u);
  }
  function show({ latitude: a, longitude: b, accuracy: acc }) {
    if (a < 20.4 || a > 26.8 || b < 87.9 || b > 92.8) { stop(); return say("মনে হচ্ছে আপনি এখন বাংলাদেশের বাইরে।"); }
    const h = Math.sin(((lat - a) * rad) / 2) ** 2 + Math.cos(a * rad) * Math.cos(lat * rad) * Math.sin(((lng - b) * rad) / 2) ** 2;
    const km = 12742 * Math.asin(Math.sqrt(h)), from = [(b - 87.9) * 91.3, (26.75 - a) * 100], there = acc <= 100 && km <= 0.1, first = !last;
    last = from;
    $("[data-way-km]").hidden = false;
    $("[data-way-km]").textContent = there ? "আপনি পৌঁছে গেছেন" : `${words(km)} দূরে`;
    say(there ? "" : acc > 1000 ? "আপনার লোকেশন এখন মোটামুটি, তাই দূরত্বও আনুমানিক।" : "সোজা পথে মাপা, রাস্তায় আরও বেশি হবে।");
    way.classList.add("live");
    // Both on the map, with room for the pin and the names; never closer than about 1.5 km across
    const w = map.clientWidth, tall = map.clientHeight, s = Math.min((w - 110) / Math.abs(to[0] - from[0] || 0.001), (tall - 116) / Math.abs(to[1] - from[1] || 0.001), w / 1.35);
    const aim = [(to[0] + from[0]) / 2 - w / s / 2, (to[1] + from[1]) / 2 - (tall / 2 + 12) / s, w / s, tall / s], old = eye, mine = ++run, start = performance.now();
    if (!first || calm) { eye = aim; return put(from, acc); }
    requestAnimationFrame(function step(t) {
      if (mine !== run) return;
      const k = Math.min(1, Math.max(0, (t - start) / 1100)), e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2, size = old[2] * (aim[2] / old[2]) ** e, mid = (i, j) => old[i] + old[j] / 2 + (aim[i] + aim[j] / 2 - old[i] - old[j] / 2) * e;
      eye = [mid(0, 2) - size / 2, mid(1, 3) - (size * tall) / w / 2, size, (size * tall) / w];
      put(from, acc);
      if (k < 1) requestAnimationFrame(step);
    });
  }
  const stop = () => { if (watch !== null) navigator.geolocation.clearWatch(watch); watch = null; way.classList.remove("live"); };
  const follow = () => {
    if (watch !== null) return;
    $("[data-way-ask]").hidden = true;
    if (!last) say("আপনি কোথায় আছেন দেখছি। ফোন জিজ্ঞেস করলে অনুমতি দিন।");
    watch = navigator.geolocation.watchPosition((p) => show(p.coords), (e) => {
      if (last && e.code !== 1) return; // the signal is gone for a moment: the last place stays
      stop();
      $("[data-way-ask]").hidden = false;
      say(e.code === 1 ? "লোকেশনের অনুমতি দেওয়া হয়নি। ব্রাউজারের সেটিংস থেকে অনুমতি দিয়ে আবার চাপুন।" : "লোকেশন পাওয়া যায়নি। ফোনের লোকেশন চালু করে আবার চাপুন।");
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 });
  };
  $("[data-way-ask]").hidden = false;
  $("[data-way-ask]").addEventListener("click", follow);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else if (last) follow(); });
  // Someone who has already said yes is not asked again
  navigator.permissions?.query({ name: "geolocation" }).then((p) => { if (p.state === "granted") follow(); }).catch(() => {});
}

/* Owner forms */
const listing = $("[data-listing]");
if (listing) {
  const show = () => $$("[data-for]", listing).forEach((f) => (f.hidden = f.disabled = f.dataset.for !== listing.elements.type.value));
  listing.addEventListener("change", show);
  show();
  const look = () => {
    const at = $("#loc").value.match(/^\s*(\d+\.\d+)\s*,\s*(\d+\.\d+)\s*$/), link = $("[data-here-map]");
    link.hidden = !at;
    if (at) link.href = `https://www.google.com/maps?q=${at[1]},${at[2]}`;
  };
  $("#loc").addEventListener("input", look);
  look();
  $("[data-here]").addEventListener("click", (e) =>
    locate(e.currentTarget, (t) => ($("[data-here-msg]").textContent = t), ({ latitude, longitude, accuracy }) => {
      $("#loc").value = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
      look();
      $("[data-here-msg]").textContent = accuracy > 100
        ? `লোকেশন নেওয়া হয়েছে, তবে ${Math.round(accuracy).toLocaleString("bn-BD")} মিটার পর্যন্ত ভুল হতে পারে। ঘরের বাইরে গিয়ে আবার চাপলে ঠিক হবে।` : "লোকেশন নেওয়া হয়েছে।";
    }));
}

$$("[data-sure]").forEach((f) => f.addEventListener("submit", (e) => { if (!confirm(f.dataset.sure)) e.preventDefault(); }));

/* Photos are made small on the owner's phone before sending. This also drops the GPS data inside them. */
async function shrink(file, side = 1400) {
  const bmp = await createImageBitmap(file);
  for (;;) {
    const k = Math.min(1, side / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    const g = c.getContext("2d");
    // JPEG has no see-through parts: without this they turn black, which ruins a logo
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.76));
    if (blob.size < 300000 || side < 400) return blob;
    side *= 0.8;
  }
}
$$("[data-upload]").forEach((upload) => upload.addEventListener("change", async () => {
  const say = (t) => ($("[data-upload-msg]", upload.closest(".up") || document).textContent = t);
  const files = [...upload.files].slice(0, +upload.dataset.left);
  let done = 0, failed = "";
  for (const file of files) {
    say(`ছবি উঠছে: ${(done + 1).toLocaleString("bn-BD")} / ${files.length.toLocaleString("bn-BD")}`);
    try {
      const res = await fetch(upload.dataset.upload, { method: "POST", body: await shrink(file, +upload.dataset.side || undefined) });
      if (!res.ok) { failed = await res.text(); break; }
      // A profile picture is swapped in place, so nothing typed in the form below is lost
      const kind = upload.dataset.upload.match(/\/pic\/(\w+)/)?.[1];
      if (kind) {
        const img = new Image();
        img.alt = "";
        img.src = await res.text();
        $(`[data-pic-${kind}]`).replaceChildren(img);
        upload.value = "";
        return say("ছবি বসেছে।");
      }
      done++;
    } catch { failed = `“${file.name}” তোলা যায়নি। JPG বা PNG ছবি দিন, ইন্টারনেট দেখুন।`; break; }
  }
  if (failed) { say(failed); upload.value = ""; if (done) setTimeout(() => location.reload(), 2500); }
  else location.reload();
}));

/* ---------- profile: the header follows what is being typed and picked ---------- */

$("[data-profile]")?.addEventListener("input", ({ target: t }) => {
  if (t.name === "color") $("[data-me]").className = `prof tone-${t.value}`;
  if (t.matches("[data-title]")) $("[data-show]").textContent = t.value;
});
$("[data-copy]")?.addEventListener("click", async (e) => {
  try { await navigator.clipboard.writeText($("[data-code]").textContent); e.target.textContent = "কপি হয়েছে"; }
  catch { getSelection().selectAllChildren($("[data-code]")); e.target.textContent = "এবার চেপে ধরে কপি করুন"; }
});

/* ---------- the turning table ---------- */

const feast = $("[data-feast]");
if (feast) {
  const round = $("[data-round]", feast), plates = $$(".plate", round), dishes = $$("[data-dish]", feast), ticks = $$(".ticks i", feast);
  const n = plates.length, step = 360 / n;
  let turn = 0, goal = 0, speed = 0, on = 0, drag = null, touched = calm, frame = 0, last = 0, seen = false;

  const paint = () => {
    round.style.setProperty("--turn", `${turn}deg`);
    const now = ((Math.round(-turn / step) % n) + n) % n;
    if (now === on) return;
    [plates, dishes, ticks].forEach((l) => { l[on].classList.remove("on"); l[now].classList.add("on"); });
    on = now;
  };
  // The goal is always a whole step, so a plate always stops in the same place.
  // The pull is worked out from the time passed, so a slow phone gets there just as soon as a fast one
  const tick = (now) => {
    frame = 0;
    if (!round.isConnected) return;
    if (!drag) {
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016), far = turn - goal, pull = (speed + 7 * far) * dt, less = Math.exp(-7 * dt);
      last = now;
      turn = goal + (far + pull) * less;
      speed = (speed - 7 * pull) * less;
      if (calm || Math.abs(goal - turn) < 0.05) { turn = goal; speed = 0; }
    }
    paint();
    if (!drag && turn !== goal) run(); else last = 0;
  };
  const run = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const by = (k) => { goal = (Math.round(goal / step) - k) * step; run(); };

  plates.forEach((p, i) => {
    // Tab brings each plate to the front; a mouse press must not, the plate would run away from the click
    p.addEventListener("focus", () => { if (p.matches(":focus-visible")) { touched = true; by((((i - Math.round(-goal / step)) % n) + n + n / 2) % n - n / 2); } });
    // The plate that was pressed grows into the one on the next page
    p.addEventListener("click", () => { $("img", p).style.viewTransitionName = "dish"; });
  });

  const angle = (e) => {
    const b = round.getBoundingClientRect();
    return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI;
  };
  round.addEventListener("dragstart", (e) => e.preventDefault());
  round.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    touched = true;
    drag = { id: e.pointerId, last: angle(e), x: e.clientX, y: e.clientY, from: Math.round(turn / step), moved: false };
  });
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
      drag.moved = true;
      drag.last = angle(e);
      // From here on it is a turn, not a press: the plates no longer take the click
      round.classList.add("held");
      round.setPointerCapture(e.pointerId);
    }
    const a = angle(e), d = ((a - drag.last + 540) % 360) - 180;
    drag.last = a;
    turn += d;
    run();
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.moved) {
      // Even a short pull brings the next plate to the marked place; a long one goes as far as it was pulled
      const pulled = turn / step - drag.from;
      goal = (drag.from + (Math.abs(pulled) < 0.05 ? 0 : Math.sign(pulled) * Math.max(1, Math.round(Math.abs(pulled))))) * step;
      speed = 0;
    }
    drag = null;
    run();
    setTimeout(() => round.classList.remove("held"), 50);
  };
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", drop);

  // The wheel turns the table one plate at a time; after the first or last plate the page scrolls on
  let rest = 0;
  round.addEventListener("wheel", (e) => {
    const k = Math.sign(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY), at = Math.round(-goal / step);
    if (!k || e.ctrlKey || at + k < 0 || at + k > n - 1) return;
    e.preventDefault();
    touched = true;
    if (e.timeStamp - rest < 260) return;
    rest = e.timeStamp;
    by(k);
  }, { passive: false });

  // Until somebody touches it, the table turns by itself while it is in view
  new IntersectionObserver(([s]) => (seen = s.isIntersecting), { threshold: 0.2 }).observe(round.parentElement);
  const clock = setInterval(() => {
    if (touched || !round.isConnected) return clearInterval(clock);
    if (seen && !document.hidden && !feast.matches(":hover, :focus-within")) by(on === n - 1 ? 1 - n : 1);
  }, 3800);
}

/* ---------- hotels: a new photo every two seconds ---------- */

const stays = $("[data-stays]");
if (stays) {
  const inns = $$(".inn", stays), marks = $$(".ticks i", stays), n = inns.length;
  let at = 0, since = Date.now(), press = null, seen = true;
  const show = (k) => {
    const to = (at + k + n) % n;
    [inns, marks].forEach((l) => { l[at].classList.remove("on"); l[to].classList.add("on"); });
    at = to;
    since = Date.now();
    inns[at].hidden = inns[(at + 1) % n].hidden = false;
  };
  // A photo that has not arrived yet is waited for; one that failed is passed over
  const ready = (k) => $("img", inns[(at + k) % n]).complete;
  const good = (k) => $("img", inns[(at + k) % n]).naturalWidth > 0;
  new IntersectionObserver(([s]) => (seen = s.isIntersecting)).observe(stays);
  const clock = setInterval(() => {
    if (!stays.isConnected) return clearInterval(clock);
    if (calm || press || !seen || document.hidden || $(".inn:focus-visible", stays)) return (since = Date.now());
    if (Date.now() - since < 1950 || !ready(1)) return;
    if (good(1)) show(1); else { inns[(at + 2) % n].hidden = false; if (ready(2) && good(2)) show(2); }
  }, 100);

  // A finger can also push to the next or the last one; holding it still keeps the photo
  stays.addEventListener("dragstart", (e) => e.preventDefault());
  stays.addEventListener("pointerdown", (e) => { if (!e.button) press = { id: e.pointerId, x: e.clientX, moved: false }; });
  addEventListener("pointermove", (e) => {
    if (!press || press.moved || e.pointerId !== press.id || Math.abs(e.clientX - press.x) < 10) return;
    press.moved = true;
    // From here on it is a push, not a press: the slides no longer take the click
    stays.classList.add("held");
    stays.setPointerCapture(e.pointerId);
  });
  const letGo = (e) => {
    if (!press || e.pointerId !== press.id) return;
    const by = e.clientX - press.x;
    press = null;
    if (e.type === "pointerup" && Math.abs(by) > 40) show(by < 0 ? 1 : -1);
    setTimeout(() => stays.classList.remove("held"), 50);
  };
  addEventListener("pointerup", letGo);
  addEventListener("pointercancel", letGo);
  stays.addEventListener("keydown", (e) => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); show(k); inns[at].focus({ focusVisible: true }); }
  });
}
