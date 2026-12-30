"use strict";
// The pages beside the first page work without this file; it only counts looks and presses, copies the code and asks twice before something is lost

const place = document.querySelector("[data-hit]");
const hit = (kind) => fetch("/api/hit", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ id: +place.dataset.hit, kind }) }).catch(() => {});
if (place) {
  hit("view");
  for (const a of document.querySelectorAll("[data-count]")) a.addEventListener("click", () => hit(a.dataset.count));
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
  p.textContent = `${f.dataset.sure} নিশ্চিত হলে আবার চাপুন।`;
  f.prepend(p);
});
