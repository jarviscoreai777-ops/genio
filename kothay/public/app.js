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
  $("[data-near]").addEventListener("click", (e) =>
    locate(e.currentTarget, (t) => ($("[data-near-msg]").textContent = t), ({ latitude, longitude }) => {
      // Three decimals is about 100 metres: enough to sort by distance
      location.href = `/search?type=${form.elements.type.value}&lat=${latitude.toFixed(3)}&lng=${longitude.toFixed(3)}`;
    }));
}

/* The map: choosing a district draws the way there from Dhaka */
const map = $("[data-map]");
if (map) {
  const input = $("#q"), tag = $("[data-tag]"), pin = $(".pin", map), route = $(".route", map);
  const dots = $$(".dot", map);
  const start = dots.find((d) => d.dataset.d === "dhaka");
  const names = new Map();
  $$("#places option").forEach((o) => names.set(o.textContent.toLowerCase(), o.value));
  let on = null;

  const label = (dot) => {
    tag.textContent = dot ? dot.dataset.n : "";
    if (!dot) return;
    const v = map.viewBox.baseVal;
    tag.style.left = `${((dot.dataset.x - v.x) / v.width) * 100}%`;
    tag.style.top = `${((dot.dataset.y - v.y) / v.height) * 100}%`;
  };
  const replay = (el) => { el.classList.remove("go"); el.getBoundingClientRect(); el.classList.add("go"); };

  const choose = (dot) => {
    if (dot === on) return;
    on?.classList.remove("on");
    on = dot;
    dot.classList.add("on");
    label(dot);
    const [x0, y0, x, y] = [start.dataset.x, start.dataset.y, dot.dataset.x, dot.dataset.y].map(Number);
    const bend = 0.22;
    route.setAttribute("d", dot === start ? "" : `M${x0} ${y0}Q${(x0 + x) / 2 + (y - y0) * bend} ${(y0 + y) / 2 - (x - x0) * bend} ${x} ${y}`);
    pin.setAttribute("transform", `translate(${x} ${y})`);
    replay(route);
    replay(pin);
  };

  dots.forEach((dot) => {
    dot.addEventListener("click", () => { choose(dot); input.value = dot.dataset.n; input.focus({ preventScroll: true }); });
    dot.addEventListener("pointerenter", () => label(dot));
    dot.addEventListener("pointerleave", () => label(on));
  });
  const typed = () => {
    const t = input.value.trim().normalize("NFC");
    const bn = names.get(t.toLowerCase()) || t;
    const dot = dots.find((d) => d.dataset.n.normalize("NFC") === bn.normalize("NFC"));
    if (dot) choose(dot);
  };
  input.addEventListener("input", typed);
  typed();
}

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
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  let side = 1400;
  for (;;) {
    const k = Math.min(1, side / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.76));
    if (blob.size < 300000 || side < 700) return blob;
    side *= 0.8;
  }
}
const upload = $("[data-upload]");
upload?.addEventListener("change", async () => {
  const say = (t) => ($("[data-upload-msg]").textContent = t);
  const files = [...upload.files].slice(0, +upload.dataset.left);
  let done = 0, failed = "";
  for (const file of files) {
    say(`ছবি উঠছে: ${(done + 1).toLocaleString("bn-BD")} / ${files.length.toLocaleString("bn-BD")}`);
    try {
      const res = await fetch(upload.dataset.upload, { method: "POST", body: await shrink(file) });
      if (!res.ok) { failed = await res.text(); break; }
      done++;
    } catch { failed = `“${file.name}” তোলা যায়নি। JPG বা PNG ছবি দিন, ইন্টারনেট দেখুন।`; break; }
  }
  if (failed) { say(failed); upload.value = ""; if (done) setTimeout(() => location.reload(), 2500); }
  else location.reload();
});
