/* Liquid Glass 1.0
   Panes that bend, split and magnify what lies behind them, in place of a flat blur.

   optic  Chrome, Edge, Samsung Internet: an SVG displacement filter bends the live page, words and video included
   lens   Safari and Firefox, for panes inside a .lg-stage: a WebGL shader draws the bent picture, map or video
   frost  slow devices, and panes on a plain page in Safari and Firefox: a small blur, rim and scrim, no shader
   solid  "Glass mode" off, or the device asks for less transparency: a filled surface

   The scrim behind words is there in all four, so white or black words stay readable over anything */
const LiquidGlass = (() => {
  "use strict";
  const tag = document.currentScript;
  const page = document.documentElement, NS = "http://www.w3.org/2000/svg";
  const set = { on: true, refraction: 0.22, dispersion: 0.08, magnify: 1.05, quality: tag?.dataset.quality || "auto", ripple: ".lg" };
  const asks = (q) => matchMedia(`(prefers-reduced-${q}: reduce)`), calm = asks("motion"), dense = asks("transparency"), hovers = matchMedia("(hover: hover)");
  const bends = /Chrome\/\d/.test(navigator.userAgent); // Chromium, also inside Android apps. Others accept the CSS, but draw nothing
  const canShade = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
  const panes = new Map(), stages = new Map();
  let tier = "frost", split = true, slowed = 0, moving = 0, due = false, count = 0, frame = 0, light = 215, finger = null, held = [0, 0], leaned = 0;

  /* ---------- the shape of the glass ---------- */

  // How far light is moved by a rounded edge, from the rim (0) to the flat middle (1): a squircle edge, Snell's law, glass of index 1.5
  const EDGE = Float32Array.from({ length: 129 }, (_, i) => {
    const t = Math.max(i / 128, 0.004), u = 1 - t, y = (1 - u ** 4) ** 0.25, slope = u ** 3 / (1 - u ** 4) ** 0.75, a = Math.atan(slope);
    return Math.tan(a - Math.asin(Math.sin(a) / 1.5)) * (y + 0.35);
  });
  const most = Math.max(...EDGE);
  EDGE.forEach((v, i) => (EDGE[i] = v / most));

  const own = (el, name) => (el.dataset[name] ? +el.dataset[name] : null);
  function shape(el) {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight), low = Math.min(w, h, 72), round = getComputedStyle(el).borderTopLeftRadius, turn = parseFloat(round) || 0;
    return { w, h, r: Math.min(round.endsWith("%") ? (turn / 100) * Math.min(w, h) : turn, w / 2, h / 2), rim: Math.min(low * 0.42, 28),
      edge: (own(el, "lgRefraction") ?? set.refraction) * low * 1.2, zoom: own(el, "lgMagnify") ?? set.magnify };
  }

  /* ---------- optic: the filter ---------- */

  const node = (name, at = {}) => { const n = document.createElementNS(NS, name); for (const k in at) n.setAttribute(k, at[k]); return n; };
  const drawer = node("svg", { width: 0, height: 0, "aria-hidden": "true", style: "position:absolute" });

  // Each pixel of the map says where to look instead: red sideways, green up and down. Panes of one size share it
  const maps = new Map();
  function drawMap(form) {
    const key = Object.values(form).join();
    if (!maps.has(key)) { if (maps.size > 40) maps.clear(); maps.set(key, drawPixels(form)); }
    return maps.get(key);
  }
  function drawPixels({ w, h, r, rim, edge, zoom }) {
    const paper = document.createElement("canvas"), pen = paper.getContext("2d"), map = pen.createImageData((paper.width = w), (paper.height = h)), data = map.data;
    const pull = 1 - 1 / zoom, reach = edge + (Math.max(w, h) / 2) * pull || 1;
    for (let y = 0, at = 0; y < h; y++) for (let x = 0; x < w; x++, at += 4) {
      const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2, qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
      const corner = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)), deep = r - corner - Math.min(Math.max(qx, qy), 0);
      let nx = 0, ny = 0;
      if (deep < rim) {
        const force = EDGE[Math.max(0, Math.min(128, Math.round((deep / rim) * 128)))] * edge;
        if (qx > 0 && qy > 0) { nx = (qx / corner) * force; ny = (qy / corner) * force; } else if (qx > qy) nx = force; else ny = force;
      }
      data[at] = 128 - ((Math.sign(px) * nx + px * pull) / reach) * 127;
      data[at + 1] = 128 - ((Math.sign(py) * ny + py * pull) / reach) * 127;
      data[at + 2] = 128;
      data[at + 3] = 255;
    }
    pen.putImageData(map, 0, 0);
    return { href: paper.toDataURL(), scale: reach * 2.008 };
  }
  function drawFilter(p) {
    const { w, h } = p.form, { href, scale } = drawMap(p.form), box = { x: 0, y: 0, width: w, height: h };
    const f = node("filter", { id: p.id, ...box, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
    f.append(node("feImage", { ...box, href, result: "map" }));
    // Red bends a little less than blue, as in a real edge of glass: three passes, one per colour. One pass where the device is slower
    const ways = split && set.dispersion ? [[1 - set.dispersion, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0"], [1, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0"], [1 + set.dispersion, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"]] : [[1]];
    p.passes = ways.map(([share, only], i) => {
      const bend = node("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: scale * share, xChannelSelector: "R", yChannelSelector: "G", result: `bent${i}` });
      f.append(bend);
      if (only) f.append(node("feColorMatrix", { in: `bent${i}`, values: `${only}  0 0 0 1 0`, result: `only${i}` }));
      return [bend, scale * share];
    });
    if (ways.length > 1) f.append(node("feBlend", { in: "only0", in2: "only1", mode: "screen", result: "both" }), node("feBlend", { in: "both", in2: "only2", mode: "screen" }));
    document.getElementById(p.id)?.remove();
    drawer.append(f);
    p.el.style.setProperty("--lg-bend", `url(#${p.id})`);
  }

  /* ---------- lens: the shader ---------- */

  const SHADER = `#version 300 es
  precision highp float;
  uniform sampler2D pic; uniform vec2 size, cover; uniform vec4 box; uniform vec4 form; uniform vec4 look; uniform vec3 wave; uniform float dpr;
  out vec4 color;
  float inside(vec2 p) { vec2 q = abs(p) - box.zw * .5 + form.x; return form.x - length(max(q, 0.)) - min(max(q.x, q.y), 0.); }
  vec3 at(vec2 p) { return texture(pic, (p / size - .5) * cover + .5).rgb; }
  void main() {
    vec2 here = vec2(gl_FragCoord.x, size.y * dpr - gl_FragCoord.y) / dpr, p = here - box.xy - box.zw * .5;
    float deep = inside(p);
    vec2 e = vec2(.5, 0.), out_ = -normalize(vec2(inside(p + e.xy) - inside(p - e.xy), inside(p + e.yx) - inside(p - e.yx)) + 1e-5);
    float t = clamp(deep / form.y, 0.004, 1.), u = 1. - t, a = atan(u * u * u / pow(1. - u * u * u * u, .75));
    float force = tan(a - asin(sin(a) / 1.5)) * (pow(1. - u * u * u * u, .25) + .35) * ${(1 / most).toFixed(4)} * form.z * step(deep, form.y);
    vec2 rim = -out_ * force * look.x, move = -p * (1. - 1. / form.w) * look.x;
    float ring = length(here - wave.xy) - wave.z * 190.;
    move += normalize(here - wave.xy + 1e-4) * exp(-ring * ring / 260.) * 5. * (1. - wave.z) * step(.001, wave.z);
    move += here; // only the rim splits the colours
    vec3 c = vec3(at(move + rim * (1. - look.y)).r, at(move + rim).g, at(move + rim * (1. + look.y)).b);
    c = clamp(c * look.z, 0., 1.);
    float on = clamp(deep * dpr + .5, 0., 1.);
    color = vec4(c * on, on);
  }`;
  function openStage(el) {
    const media = el.querySelector("[data-lg-media]:not([hidden])"), canvas = document.createElement("canvas"), gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    const part = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const run = gl.createProgram();
    gl.attachShader(run, part(gl.VERTEX_SHADER, "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }"));
    gl.attachShader(run, part(gl.FRAGMENT_SHADER, SHADER));
    gl.linkProgram(run);
    gl.useProgram(run);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    canvas.className = "lg-canvas";
    canvas.setAttribute("aria-hidden", "true");
    el.append(canvas);
    const s = { el, canvas, gl, media, fresh: true, seen: true, spot: Object.fromEntries(["size", "cover", "box", "form", "look", "wave", "dpr"].map((n) => [n, gl.getUniformLocation(run, n)])) };
    s.eye = new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; wake(); });
    s.eye.observe(el);
    return s;
  }
  function drawStage(s) {
    const { gl, canvas, el } = s, media = el.querySelector("[data-lg-media]:not([hidden])"), w = el.clientWidth, h = el.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    if (media !== s.media) { s.media = media; s.fresh = true; }
    const mw = media?.videoWidth || media?.naturalWidth || media?.width, mh = media?.videoHeight || media?.naturalHeight || media?.height, film = media?.tagName === "VIDEO";
    if (!mw || (film && media.readyState < 2)) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    if (s.fresh || film) { try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, media); gl.generateMipmap(gl.TEXTURE_2D); } catch { return; } s.fresh = false; }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);
    gl.uniform2f(s.spot.size, w, h);
    gl.uniform1f(s.spot.dpr, dpr);
    const fit = Math.max(w / mw, h / mh);
    gl.uniform2f(s.spot.cover, w / (mw * fit), h / (mh * fit));
    const from = el.getBoundingClientRect();
    for (const p of panes.values()) {
      if (p.stage !== el || p.inner || !p.form?.w) continue;
      const b = p.el.getBoundingClientRect(), x = b.x - from.x, y = b.y - from.y, f = p.form;
      gl.scissor(Math.floor((x - 1) * dpr), Math.floor((h - y - b.height - 1) * dpr), Math.ceil((b.width + 2) * dpr), Math.ceil((b.height + 2) * dpr));
      gl.uniform4f(s.spot.box, x, y, b.width, b.height);
      gl.uniform4f(s.spot.form, Math.min(f.r, b.height / 2), f.rim, f.edge, f.zoom);
      gl.uniform4f(s.spot.look, p.thick, split ? set.dispersion : 0, p.tone === "light" ? 1.03 : 0.85, 0);
      gl.uniform3f(s.spot.wave, x + p.wave[0], y + p.wave[1], p.wave[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }

  /* ---------- which way each pane is drawn ---------- */

  const weak = () => navigator.connection?.saveData || (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory || 4) <= 2;
  function choose() {
    tier = !set.on || dense.matches ? "solid" : set.quality !== "auto" ? set.quality : weak() || slowed > 1 ? "frost" : bends ? "optic" : canShade ? "lens" : "frost";
    split = slowed < 1;
    page.dataset.lg = tier;
    if (tier === "lens") for (const el of document.querySelectorAll(".lg-stage")) { if (!stages.has(el)) { const s = openStage(el); if (s) stages.set(el, s); } }
    for (const s of stages.values()) s.canvas.hidden = tier !== "lens";
    rebuild();
  }
  // All panes are measured first and dressed then: one layout, not one for each pane. The bending ones follow one in a frame, so nothing halts
  const queue = new Set();
  function rebuild(list = [...panes.values()]) {
    for (const p of list) p.form = shape(p.el);
    for (const p of list) if (tier === "optic" && p.form.w && list.length > 2) queue.add(p); else { queue.delete(p); build(p); }
    if (queue.size) requestAnimationFrame(dressNext);
    wake();
  }
  function dressNext() {
    const [p] = queue;
    queue.delete(p);
    if (p && panes.get(p.el) === p) build(p);
    if (queue.size) requestAnimationFrame(dressNext);
  }
  function build(p) {
    p.stage = p.el.closest(".lg-stage");
    p.tone = p.el.closest("[data-lg-tone]")?.dataset.lgTone || "dark";
    // Glass on glass: the browser lets the inner pane see nothing but its parent, so it gets a plain tint and the rim
    p.inner = !!p.el.parentElement?.closest(".lg");
    p.el.dataset.lgBy = tier === "solid" ? tier : p.inner ? "inner" : tier === "lens" && !stages.has(p.stage) ? "frost" : tier;
    p.passes = null;
    if (tier === "optic" && !p.inner && p.form.w && p.form.h) drawFilter(p);
    else { p.el.style.removeProperty("--lg-bend"); document.getElementById(p.id)?.remove(); }
  }

  /* ---------- thickness, light and ripples ---------- */

  // A pane gets thicker as the mouse comes near, thinner under a press, and swings back like a drop. A new thickness is a new filter, so
  // nothing of this happens while the page moves, and on a phone only the pressed pane does it
  function tick() {
    frame = 0;
    let busy = false;
    if (moving && tier !== "lens") return;
    for (const p of panes.values()) {
      if (!p.form?.w) continue;
      let want = 1;
      if (!calm.matches && tier !== "solid" && tier !== "frost") {
        if (finger) { const b = p.el.getBoundingClientRect(), far = Math.hypot(Math.max(b.x - finger[0], 0, finger[0] - b.right), Math.max(b.y - finger[1], 0, finger[1] - b.bottom)); want += Math.max(0, 1 - far / 130) * 0.4; }
        if (p.pressed) want *= 0.55;
      }
      p.speed = (p.speed + (want - p.thick) * 0.09) * 0.8;
      p.thick += p.speed;
      if (Math.abs(p.speed) + Math.abs(want - p.thick) < 0.002) { p.thick = want; p.speed = 0; } else busy = true;
      if (p.passes && Math.abs(p.thick - p.shown) > 0.004) { p.passes.forEach(([n, s]) => n.setAttribute("scale", s * p.thick)); p.shown = p.thick; }
      if (Math.abs(light - p.lit) > 2) { p.lit = light; p.el.style.setProperty("--lg-angle", `${light}deg`); }
      if (p.wave[2]) { p.wave[2] = p.wave[2] >= 1 ? 0 : Math.min(1, p.wave[2] + 0.028); busy = true; }
    }
    if (tier === "lens") for (const s of stages.values()) { if (!s.seen) continue; drawStage(s); if (s.media?.tagName === "VIDEO" && !s.media.paused) busy = true; }
    if (busy) wake();
  }
  const wake = () => { frame ||= requestAnimationFrame(tick); };
  const lean = (x, y) => { light = Math.round((Math.atan2(y, x) * 180) / Math.PI + 90); };

  function press(e) {
    const el = e.target.closest?.(set.ripple), p = panes.get(el);
    if (!el) return;
    if (p) p.pressed = true;
    const b = el.getBoundingClientRect(), x = e.clientX - b.x, y = e.clientY - b.y;
    if (!calm.matches && tier !== "solid") {
      if (p) p.wave = [x, y, 0.02];
      const wave = document.createElement("i"), ring = document.createElement("i");
      wave.className = "lg-wave";
      ring.className = "lg-ripple";
      ring.style.cssText = `left:${x * (el.offsetWidth / b.width)}px;top:${y * (el.offsetHeight / b.height)}px`; // the pane may be drawn smaller than it is
      wave.append(ring);
      el.append(wave);
      setTimeout(() => wave.remove(), 900);
    }
    wake();
  }
  const release = () => { for (const p of panes.values()) p.pressed = false; wake(); };
  const lets = { passive: true };
  addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" || !hovers.matches) return; finger = [e.clientX, e.clientY]; if (!calm.matches) lean(e.clientX - innerWidth / 2, e.clientY - innerHeight / 2); wake(); }, lets);
  addEventListener("pointerdown", press, lets);
  for (const n of ["pointerup", "pointercancel"]) addEventListener(n, release, lets);
  document.addEventListener("pointerleave", () => { finger = null; wake(); }, lets);
  addEventListener("resize", () => { if (tier === "lens") wake(); }, lets);
  // While something scrolls the glass holds still: the device has enough to do. Nothing is measured here
  const still = () => { moving = 0; delete page.dataset.lgStill; if (due) { due = false; choose(); } wake(); };
  const lighter = () => { slowed++; if (moving) due = true; else choose(); }; // a change of the glass would be a hitch of its own in the middle of a scroll
  addEventListener("scroll", () => { if (!moving) page.dataset.lgStill = ""; clearTimeout(moving); moving = setTimeout(still, 180); if (tier === "lens") wake(); }, { passive: true, capture: true });
  // A hand is never quite still. The light follows it four times a second at most, and only when it has really turned
  const onTilt = (e) => {
    if (e.gamma == null || calm.matches) return;
    held = [held[0] * 0.8 + e.gamma * 0.2, held[1] * 0.8 + (e.beta - 45) * 0.2];
    if (moving || e.timeStamp - leaned < 250 || Math.hypot(...held) < 14) return;
    const before = light;
    lean(...held);
    if (Math.abs(((light - before + 540) % 360) - 180) < 12) { light = before; return; }
    leaned = e.timeStamp;
    wake();
  };
  // iPhones ask first, and only after a tap: call LiquidGlass.tilt() from a button there
  const askTilt = async () => { try { if ((await self.DeviceOrientationEvent?.requestPermission?.()) === "denied") return false; } catch { return false; } addEventListener("deviceorientation", onTilt, lets); return true; };
  if (self.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) addEventListener("deviceorientation", onTilt, lets);

  // Real frames are counted while the page is used. Too few: first no colour split, then no bending at all
  let since = 0, frames = 0, last = 0, stuck = 0;
  function watch(t) {
    if (!since) since = last = t;
    frames++;
    if (t - last > 34) stuck += t - last;
    last = t;
    if (t - since < 1000) return requestAnimationFrame(watch);
    const rate = (frames * 1000) / (t - since), jerky = stuck > 350;
    since = frames = stuck = 0;
    if ((rate < 45 || jerky) && slowed < 2 && set.quality === "auto") lighter();
    setTimeout(() => ["pointermove", "scroll"].forEach((n) => addEventListener(n, begin, { once: true, passive: true, capture: true })), 1500);
  }
  let watching = false;
  const begin = () => { if (document.hidden || tier === "solid" || tier === "frost" || watching) return; watching = true; requestAnimationFrame((t) => { watch(t); setTimeout(() => (watching = false), 1500); }); };
  ["pointermove", "scroll"].forEach((n) => addEventListener(n, begin, { once: true, passive: true, capture: true }));

  /* ---------- parts with behaviour ---------- */

  const tell = (el, value) => el.dispatchEvent(new CustomEvent("lg:change", { bubbles: true, detail: { value } }));
  // A drop of glass under the chosen button of a row: it flows to a button as soon as that is pressed. .lg-tabs keep the choice themselves;
  // a row with data-lg-drop only follows what the page marks with aria-current or aria-pressed, and has no drop while nothing is chosen
  function tabs(nav) {
    const all = [...nav.querySelectorAll("button, a")], drop = document.createElement("i"), own = nav.classList.contains("lg-tabs");
    drop.className = "lg-drop";
    nav.prepend(drop);
    let at = null, held = null, wait = 0;
    const place = (jump) => {
      const now = held || nav.querySelector("[aria-current], [aria-pressed=true]"), was = at;
      drop.classList.toggle("lg-none", !now);
      if (!now?.offsetWidth) { at = null; return; }
      const x = now.offsetLeft, w = now.offsetWidth;
      at = { x, w, now };
      Object.assign(drop.style, { width: `${w}px`, transform: `translateX(${x}px)` });
      if (jump === true || !was || calm.matches || was.now === now || was.x === x) return; // the same button, only drawn a little wider: the drop flows on
      // Only moved and stretched, never given another width on the way: so it keeps flowing while the page is busy with what was pressed
      const wide = was.w / w, from = was.x + (was.w - w) / 2, far = Math.abs(x - from), step = (at, sx, sy, offset) => ({ transform: `translateX(${at}px) scale(${sx}, ${sy})`, offset });
      drop.animate([step(from, wide, 1, 0), step((from + x) / 2, ((wide + 1) / 2) * (1 + Math.min(0.55, far / 420)), 0.8, 0.4), step(x, 0.94, 1.07, 0.76), step(x, 1, 1, 1)], { duration: 360 + far * 0.35, easing: "ease-out" });
    };
    nav.addEventListener("pointerdown", (e) => { const b = e.target.closest("button, a"); if (!b) return; clearTimeout(wait); held = b; place(); }, lets);
    for (const n of ["pointerup", "pointercancel", "pointerleave"]) nav.addEventListener(n, () => { clearTimeout(wait); wait = setTimeout(() => { held = null; place(); }, 280); }, lets);
    if (own) nav.addEventListener("click", (e) => {
      const b = e.target.closest("button, a");
      if (!b || b.hasAttribute("aria-current")) return;
      all.forEach((o) => (o === b ? o.setAttribute("aria-current", nav.dataset.current || "page") : o.removeAttribute("aria-current")));
      tell(nav, b.value || b.dataset.value || b.textContent.trim());
    });
    if (own) nav.addEventListener("keydown", (e) => {
      const i = all.indexOf(document.activeElement), to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: all.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      all[(to + all.length) % all.length].focus();
    });
    new MutationObserver(() => place()).observe(nav, { subtree: true, attributeFilter: ["aria-current", "aria-pressed"] });
    const sizes = new ResizeObserver(() => place(true));
    [nav, ...all].forEach((el) => sizes.observe(el));
  }
  function field(input) {
    const box = input.closest(".lg-slider, .lg-toggle"), out = box?.querySelector("output"), bind = input.dataset.lgBind, isRange = input.type === "range";
    const show = () => { if (!isRange) return; input.style.setProperty("--at", `${((input.value - input.min) / (input.max - input.min)) * 100}%`); if (out) out.textContent = `${input.value}%`; };
    input.addEventListener("input", () => {
      show();
      if (bind) api.set({ [bind]: isRange ? input.value / 100 : input.checked });
      tell(input, isRange ? +input.value : input.checked);
    });
    show();
  }
  // Stars: native radio buttons, so the arrow keys and screen readers work. Pressing the chosen one again clears it.
  // The star: Hugeicons Free, MIT, © Hugeicons (hugeicons.com)
  const STAR = "M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";
  function rating(box) {
    const max = +box.dataset.max || 5, name = box.dataset.name || `lg-stars-${++count}`, start = +box.dataset.value || 0;
    let had = start;
    for (let i = 1; i <= max; i++) {
      const input = Object.assign(document.createElement("input"), { type: "radio", name, value: i, checked: i === start }), label = document.createElement("label"), star = node("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
      input.setAttribute("aria-label", `${i} out of ${max}`);
      star.append(node("path", { d: STAR }));
      label.append(input, star);
      box.append(label);
      const to = (v) => { had = v; box.dataset.value = v; tell(box, v || null); };
      input.addEventListener("click", () => { if (had === i) { input.checked = false; to(0); } else to(i); });
      input.addEventListener("change", () => { if (had !== i) to(i); });
    }
  }
  // A round glass to move over the page with a finger or the arrow keys
  function loupe(el) {
    let from = null, x = 0, y = 0;
    const room = () => { const b = (el.offsetParent || document.body).getBoundingClientRect(); return [b.width - el.offsetWidth - el.offsetLeft, b.height - el.offsetHeight - el.offsetTop]; };
    const move = (nx, ny) => { const [rx, ry] = room(); x = Math.max(-el.offsetLeft, Math.min(rx, nx)); y = Math.max(-el.offsetTop, Math.min(ry, ny)); el.style.translate = `${x}px ${y}px`; wake(); };
    el.addEventListener("pointerdown", (e) => { from = [e.clientX - x, e.clientY - y]; el.setPointerCapture(e.pointerId); });
    el.addEventListener("pointermove", (e) => { if (from) move(e.clientX - from[0], e.clientY - from[1]); });
    for (const n of ["pointerup", "pointercancel"]) el.addEventListener(n, () => (from = null));
    el.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key]; if (d) { e.preventDefault(); move(x + d[0], y + d[1]); } });
    new ResizeObserver(() => move(x, y)).observe(el.offsetParent || document.body);
  }

  /* ---------- for the page ---------- */

  const sizes = new ResizeObserver((list) => rebuild(list.map(({ target }) => panes.get(target)).filter((p) => p?.el.offsetWidth && (p.form?.w !== Math.round(p.el.offsetWidth) || p.form?.h !== Math.round(p.el.offsetHeight)))));
  const DONE = Symbol("ready");
  function attach(where = document) {
    const find = (q) => [...(where.matches?.(q) ? [where] : []), ...where.querySelectorAll(q)].filter((el) => !el[q + "ok"] && (el[q + "ok"] = DONE));
    const fresh = find(".lg").map((el) => { const p = { el, id: `lg-${++count}`, thick: 1, shown: 1, speed: 0, lit: 215, wave: [0, 0, 0] }; panes.set(el, p); return p; });
    rebuild(fresh);
    for (const { el } of fresh) { sizes.observe(el); if (!el.hasAttribute("data-lg-clear")) el.prepend(Object.assign(document.createElement("i"), { className: "lg-flow" })); }
    find(".lg-tabs, [data-lg-drop]").forEach(tabs);
    find(".lg-slider input, .lg-toggle input").forEach(field);
    find(".lg-rating").forEach(rating);
    find(".lg-loupe").forEach(loupe);
    return () => { for (const [el, p] of panes) if (!el.isConnected || where.contains?.(el)) { sizes.unobserve(el); document.getElementById(p.id)?.remove(); panes.delete(el); delete el[".lgok"]; el.querySelector(":scope > .lg-flow")?.remove(); } };
  }
  let later = 0;
  const api = {
    attach, tilt: askTilt, choose,
    set(to) { const mode = "on" in to || "quality" in to; Object.assign(set, to); if ("quality" in to) slowed = 0; if (mode) choose(); else { cancelAnimationFrame(later); later = requestAnimationFrame(() => rebuild()); } },
    refresh() { stages.forEach((s) => (s.fresh = true)); rebuild(); }, // the picture of a stage, or its tone, has changed
    slower: lighter, // the page itself saw that it is too much: no colour split, then no bending
    get tier() { return tier; }, get settings() { return { ...set, dispersion: split ? set.dispersion : 0 }; },
  };
  for (const q of [dense, calm]) q.addEventListener("change", choose);
  const start = () => { document.body.append(drawer); choose(); attach(); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
  return api;
})();
