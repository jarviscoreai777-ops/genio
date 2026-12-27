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

/* Owner forms */
const listing = $("[data-listing]");
if (listing) {
  const show = () => $$("[data-for]", listing).forEach((f) => (f.hidden = f.disabled = f.dataset.for !== listing.elements.type.value));
  listing.addEventListener("change", show);
  show();
  $("[data-here]").addEventListener("click", (e) =>
    locate(e.currentTarget, (t) => ($("[data-here-msg]").textContent = t), ({ latitude, longitude }) => {
      $("#loc").value = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
      $("[data-here-msg]").textContent = "লোকেশন নেওয়া হয়েছে।";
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
