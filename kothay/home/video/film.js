// A video from the phone, made ready for a post: its first seconds, smaller, as MP4, with pictures of it. This file comes only when
// somebody picks a video. mediabunny.js and worker.js are Mediabunny 1.66.8 as its makers built it (MPL-2.0, LICENSE.txt); it works with the
// encoder that the phone has itself, so nothing is sent before it is small
import { ALL_FORMATS, BlobSource, BufferTarget, Conversion, Input, Mp4OutputFormat, Output, getFirstEncodableVideoCodec } from "./mediabunny.js";

// Its helper beside the page, as a file of our own: the rules of the site allow no scripts made on the spot
globalThis[Symbol.for("mediabunny:workerUrl")] = new URL("./worker.js", import.meta.url);

const SMALL = 720, LONG = 1280, BITS = 1.5e6;

async function shrink(file, seconds, step, about) {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  try {
    const track = await input.getPrimaryVideoTrack();
    if (!track) throw new Error("bad");
    about.codec = await track.getCodec();
    about.long = await input.computeDuration();
    const w = await track.getDisplayWidth(), h = await track.getDisplayHeight(), { averagePacketRate: fps } = await track.computePacketStats(90);
    const by = Math.min(1, SMALL / Math.min(w, h), LONG / Math.max(w, h)), even = (n) => Math.max(2, Math.round((n * by) / 2) * 2);
    const width = even(w), height = even(h), codec = await getFirstEncodableVideoCodec(["avc", "vp9"], { width, height, bitrate: BITS }); // what every phone plays, or nearly every one
    if (!codec) throw new Error("device");
    const output = new Output({ format: new Mp4OutputFormat(), target: new BufferTarget() });
    const job = await Conversion.init({
      input, output, tracks: "primary", trim: { start: 0, end: seconds }, showWarnings: false, tags: {}, // no tags: they can say where it was filmed
      video: { width, height, fit: "fill", codec, bitrate: BITS, forceTranscode: true, allowRotationMetadata: false, ...(fps > 33 && { frameRate: 30 }) },
      audio: { bitrate: 96e3 },
    });
    if (!job.isValid || !job.utilizedTracks.includes(track)) throw new Error("device");
    job.onProgress = step;
    await job.execute();
    return new Blob([output.target.buffer], { type: "video/mp4" });
  } finally { input.dispose(); }
}

const soon = (el, what) => new Promise((ok, no) => {
  el.addEventListener(what, ok, { once: true });
  el.addEventListener("error", () => no(new Error("bad")), { once: true });
  setTimeout(() => no(new Error("bad")), 12000);
});
const rest = (ms) => new Promise((ok) => setTimeout(ok, ms));

// One picture to stand before the video, and six moments of it side by side for the program that looks at every video
async function look(blob, longest, known) {
  const v = Object.assign(document.createElement("video"), { muted: true, playsInline: true, preload: "auto" }), url = URL.createObjectURL(blob);
  try {
    const there = soon(v, "loadedmetadata");
    v.src = url;
    v.load();
    await there;
    const { videoWidth: w, videoHeight: h, duration } = v, all = Number.isFinite(duration) ? duration : known;
    if (!w || !(all > 0) || all > longest) throw new Error(all > longest ? "long" : "bad");
    const paper = (width, height) => { const c = document.createElement("canvas"); c.width = width; c.height = height; return c.getContext("2d"); };
    const draw = async (t, pen, x, y, wide, tall) => {
      const done = soon(v, "seeked");
      v.currentTime = t;
      await done;
      await rest(30); // Safari says it is there a moment before it is
      pen.drawImage(v, x, y, wide, tall);
    };
    const by = Math.min(1, 900 / Math.max(w, h)), first = paper(Math.round(w * by), Math.round(h * by));
    await draw(Math.min(1, all / 3), first, 0, 0, first.canvas.width, first.canvas.height);
    const part = 320 / Math.max(w, h), a = Math.round(w * part), b = Math.round(h * part), six = paper(a * 3, b * 2);
    for (let i = 0; i < 6; i++) await draw(((i + 0.5) / 6) * all, six, (i % 3) * a, i > 2 ? b : 0, a, b);
    return { still: first.canvas.toDataURL("image/jpeg", 0.8), sheet: six.canvas.toDataURL("image/jpeg", 0.75) };
  } finally { v.removeAttribute("src"); v.load(); URL.revokeObjectURL(url); }
}

// step gets a number from 0 to 100. What goes wrong is said in one word: "bad" cannot be opened, "long" is too long or too big
export async function prepare(file, { seconds, mb }, step) {
  const about = {};
  let blob;
  try { blob = await shrink(file, seconds, (n) => step(4 + n * 84), about); } catch (e) {
    // This browser cannot make it smaller. One that is short and small enough goes as it is, but not in a form that only new phones play
    console.warn(e);
    if (about.codec === "hevc" || about.codec === "av1") throw new Error("bad");
    if (file.size > mb * 1e6) throw new Error("long");
    blob = file;
  }
  step(90);
  const got = { blob, cut: blob !== file && about.long > seconds + 1, ...(await look(blob, seconds + 1.5, about.long)) };
  step(100);
  return got;
}
