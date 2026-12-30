// Which place comes first in a list. The numbers are in config.js, under ORDER.
// The first places are paid for and marked as sponsored; everything after them is sorted by its reviews
import { PLANS, ORDER } from "./config.js";

const { sponsored, minutes, enough, lowest, middle, weight, near, kmPerStar } = ORDER;

// The average, pulled towards the middle until there are enough reviews: one person's 5 stars do not beat
// 4.7 from forty people, and a place without reviews starts in the middle
export const score = (l) => (l.stars + middle * weight) / (l.reviews + weight);

// The same for the database. Between equals the bigger plan is first, then the newer place
const RANK = `CASE WHEN l.paid_until <= unixepoch() THEN 0 ${Object.entries(PLANS).map(([k, p]) => `WHEN l.plan = '${k}' THEN ${p.rank}`).join(" ")} ELSE 0 END`;
export const BEST = `(l.stars + ${(middle * weight).toFixed(1)}) / (l.reviews + ${weight}) DESC, ${RANK} DESC, l.id DESC`;

// The plan that is paid for now, or ""
export const planNow = (l) => (l.plan && l.paid_until > Date.now() / 1000 ? l.plan : "");

// Money does not lift a place that people have found bad
export const mayLead = (l) => planNow(l) === "max" && !(l.reviews >= enough && l.stars / l.reviews < lowest);

const rank = (l) => PLANS[planNow(l)]?.rank ?? 0;

// more: sponsored places that the list itself was too short for.
// Places with km (from the visitor) are sorted by reviews and distance together, and only the really near ones may lead.
// When more places have paid than there is room for, they take turns, so that each is seen as often as the others
export function arrange(list, { more = [], at = Date.now() / 1000 } = {}) {
  const all = new Map([...more, ...list].map((l) => [l.id, l]));
  const paid = [...all.values()].filter((l) => mayLead(l) && !(l.km > near)).sort((a, b) => a.id - b.id);
  const n = Math.min(sponsored, paid.length), turn = Math.floor(at / 60 / minutes) * n;
  const first = Array.from({ length: n }, (_, i) => paid[(turn + i) % paid.length]);
  const worth = (l) => score(l) - (l.km ?? 0) / kmPerStar;
  const rest = list.filter((l) => !first.some((x) => x.id === l.id)).map((l) => [worth(l), l]);
  rest.sort(([x, a], [y, b]) => y - x || rank(b) - rank(a) || b.id - a.id);
  return [...first.map((l) => ({ ...l, ad: true })), ...rest.map((x) => x[1])];
}
