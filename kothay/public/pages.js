"use strict";
// The pages beside the first page work without this file; it only counts looks and presses, copies the code and asks twice before something is lost
const inEnglish = document.documentElement.lang === "en";

const place = document.querySelector("[data-hit]");
const hit = (kind, more) => fetch("/api/hit", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ id: +place.dataset.hit, kind, ...more }) }).catch(() => {});
if (place) {
  hit("view");
  for (const a of document.querySelectorAll("[data-count]")) a.addEventListener("click", () => hit(a.dataset.count));
  // Which posts were on the screen: told once, when the page is left
  const met = new Set(), eye = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) { met.add(+e.target.dataset.post); eye.unobserve(e.target); } }, { threshold: 0.5 });
  for (const li of document.querySelectorAll("[data-post]")) eye.observe(li);
  const tell = () => { if (met.size) hit("posts", { posts: [...met] }); met.clear(); };
  addEventListener("pagehide", tell);
  document.addEventListener("visibilitychange", () => { if (document.hidden) tell(); });
}

const copy = document.querySelector("[data-copy]");
copy?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(document.querySelector("[data-code]").textContent); copy.textContent = "কপি হয়েছে"; } catch { copy.textContent = "হাতে লিখে রাখুন"; }
});

// The first press says what will happen, the second one does it
for (const f of document.querySelectorAll("[data-sure]")) f.addEventListener("submit", (e) => {
  if (f.dataset.asked) return;
  e.preventDefault();
  f.dataset.asked = 1;
  const p = document.createElement("p");
  p.className = "msg bad";
  p.setAttribute("role", "alert");
  p.textContent = `${f.dataset.sure} ${inEnglish ? "Press again if you are sure." : "নিশ্চিত হলে আবার চাপুন।"}`;
  f.prepend(p);
});
