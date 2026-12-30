// Opens HEIC photos, which many phones make and few browsers can show. It works beside the page, so nothing stands still meanwhile, and
// is loaded only when somebody chooses such a photo. libheif.js: https://github.com/catdad-experiments/libheif-js 1.23.7 (LGPL-3.0)
importScripts("libheif.js");
onmessage = async ({ data }) => {
  try {
    const lib = typeof libheif === "function" ? await libheif() : libheif;
    await lib.ready;
    const all = new lib.HeifDecoder().decode(data), one = all.find((x) => x.is_primary?.()) ?? all[0], width = one.get_width(), height = one.get_height();
    const got = await new Promise((ok) => one.display({ data: new Uint8ClampedArray(width * height * 4), width, height }, ok));
    postMessage(got && { width, height, dots: got.data }, got ? [got.data.buffer] : []);
  } catch { postMessage(null); }
};
