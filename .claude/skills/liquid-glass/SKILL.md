---
name: liquid-glass
description: Build interface parts from "Liquid Glass" - panes that refract, slightly magnify and colour-split what lies behind them instead of a flat CSS backdrop blur. Use when someone asks for liquid glass, glass buttons, a glass tab bar, a refraction or lens effect, or glass over a photo, map or video. Holds ready HTML, CSS and JavaScript (tabs, buttons, switch, slider, stars, loupe) with fallbacks for slow devices, reduced motion and high contrast.
---

# Liquid Glass

Two files without dependencies, in `kit/`: `liquid-glass.css` and `liquid-glass.js`. `kit/index.html` is the live demo with every part; open it through a small web server (`python3 -m http.server -d kit`), not as a file.

## Use

1. Copy the two files into the project and load them: `<link rel="stylesheet" href="liquid-glass.css">`, `<script src="liquid-glass.js" defer></script>`.
2. Give a pane the class `lg`. Its `border-radius` is the shape of the glass.
3. Glass on a photo, map or film: put both in a `.lg-stage` and mark the media with `data-lg-media` (`img`, `canvas` or `video`; same origin or CORS, otherwise Safari and Firefox fall back to blur).
4. Set the tone on the stage or the pane: `data-lg-tone="dark"` (white words, for photos and film) or `"light"` (black words, for light grounds). Call `LiquidGlass.refresh()` after changing the media or the tone.
5. The media has words of its own (a map, a page): add `data-lg-busy`, it makes the ground behind labels stronger.

```html
<div class="lg-stage" data-lg-tone="dark">
  <img data-lg-media src="photo.webp" alt="">
  <button class="lg lg-btn">Reschedule</button>
  <button class="lg lg-btn" data-main>Confirm</button>
  <nav class="lg lg-tabs" aria-label="Main">
    <button value="home" aria-current="page">Home</button><button value="search">Search</button>
    <button value="library">Library</button><button value="profile">Profile</button>
  </nav>
</div>
```

| Part | Markup |
|---|---|
| Tabs | `nav.lg.lg-tabs` with buttons or links, `aria-current` on the chosen one; `lg-words` for a row without icons |
| Button | `button.lg.lg-btn`; `data-main` for the one main action of a screen |
| Glass mode | `label.lg-toggle > input[type=checkbox][role=switch][data-lg-bind=on]` |
| Refraction | `label.lg-slider > output + input[type=range][min=0][max=50][value=22][data-lg-bind=refraction]` |
| Stars | `fieldset.lg-rating[data-value][data-max]` with a `legend`; the kit adds the radio buttons |
| Loupe | `button.lg.lg-loupe[data-lg-clear][aria-label]`, dragged or moved with the arrow keys |

Every part sends `lg:change` with `event.detail.value`.

A row of your own (a site's menu, a language switch) gets the flowing drop without the look of `lg-tabs`: put `data-lg-drop` on it. The drop follows `aria-current` or `aria-pressed="true"` as the page sets them, and hides when nothing is chosen. It is only moved and stretched (`transform`), so it keeps flowing while the page is busy with what was pressed; do not animate its width.

## Motion inside the glass

Two soft colours drift under the scrim (`--lg-flow-1`, `--lg-flow-2`), the light on the rim follows the mouse or the phone, and a press sends a ripple. The drift is a transform and nearly free; it rests while something scrolls. Do not animate the rim itself: a light that travelled round it by a custom property kept the main thread at work in every frame (about 100 ms a second on one page, 5 without it), and every change of section stuttered. `data-lg-clear` leaves the colours out.

## From code

```js
LiquidGlass.set({ refraction: 0.22, dispersion: 0.08, magnify: 1.05 }); // these are the defaults
LiquidGlass.set({ on: false });              // solid surfaces
LiquidGlass.set({ quality: "auto" });        // or "optic", "lens", "frost" to force one while testing
const off = LiquidGlass.attach(element);     // for parts added later; off() lets go of them
await LiquidGlass.tilt();                    // iPhone: only from a tap; other phones start by themselves
LiquidGlass.tier;                            // which way is in use now
LiquidGlass.set({ ripple: ".lg, .btn" });    // ripples on buttons that are no panes too
LiquidGlass.slower();                        // one step lighter, when the page counts frames itself; waits until a scroll has ended
```

Start light and grow: `<script src="liquid-glass.js" data-quality="frost" defer>`, then `set({ quality: "auto" })` once the page has counted enough frames.

One pane can differ: `data-lg-refraction="0.4"`, `data-lg-magnify="1.2"`. In CSS: `--lg-scrim`, `--lg-tint`, `--lg-blur`, `--lg-specular`, `--lg-accent`, `--lg-on-accent`.

React: load both files once, then `useEffect(() => LiquidGlass.attach(ref.current), [])`. The returned function is the clean-up. The kit adds its own nodes inside tabs (`.lg-drop`) and ratings, so let React render those parts once and read them through `lg:change`.

## How it is drawn

| Way | Where | What |
|---|---|---|
| `optic` | Chromium | SVG displacement map in `backdrop-filter`, bends live HTML; three passes for red, green, blue |
| `lens` | Safari, Firefox, inside a stage | one WebGL2 canvas per stage, the same shape and numbers in a shader |
| `frost` | data saver, 2 cores or 2 GB, too few frames, or no stage in Safari and Firefox | small blur, rim, scrim |
| `solid` | glass mode off, reduced transparency | plain filled surface |

Frames are counted while the page is used. Below 42 a second the colour split goes first, then all bending.

## Rules

- **No bright spots.** The light is an even thin rim that turns with the pointer or the phone. Add no flares, glints or white blobs.
- Keep `--lg-scrim` at .5 or above: with it, words measured at least 4.6 to 1 over pure white and pure black. Going lower means measuring again. Main buttons need 4.5 to 1 between `--lg-accent` and `--lg-on-accent`.
- One `data-main` a screen. Squint: it should be what stands out.
- Glass does not see through glass. An `.lg` inside another gets a tint and a rim, no bending.
- Up to about ten bending panes on a screen; long lists get plain rows.
- Do not animate the size of a pane: each new size draws a new map. Move and scale instead.
- Reduced motion stops ripples, the swing, the flowing drop, the drifting colours and the travelling light. Autoplaying film is the page's own job to stop.

## Checked, and not

Checked in Chromium at 390 and 1200 px: all four ways (the Safari one by forcing it), reduced motion, more contrast, low memory, keys, contrast over stripes, map, photo, film, pure white and pure black. Not checked: a real iPhone, Safari, Firefox, tilt on a real phone.

## Credits

Star shape: Hugeicons Free, MIT. Media in `kit/media` is only for the demo; its authors stand at the foot of `kit/index.html`.
