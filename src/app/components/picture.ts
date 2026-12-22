import pictures from "virtual:pictures";

// Lets the browser choose the picture that fits the screen: small on a phone, large on a big or very
// sharp screen. Never smaller than what the screen can show, so nothing looks soft.
//
//   <img {...fit(src, ["(min-width: 1024px)", "380px", "520px"], ["", "78vw", "380px"])} alt="…" />
//
// Each list says: on this screen the box is this wide and this high. The last one has no condition.

export type Box = [media: string, width: string, height: string];
type Local = { w: number; h: number; s: [number, string][]; p?: [number, string][] };
const LOCAL = pictures as Record<string, Local | undefined>;
const STEPS = [320, 480, 640, 800, 1000, 1200, 1500, 1800];

const nameOf = (src: string) => /\/assets\/(.+)-[\w-]{8}\.webp$/.exec(src)?.[1] ?? "";
// A picture that fills its box is as wide as the box, or wider when the box is upright.
const sizes = (ratio: number, boxes: Box[]) =>
  boxes.map(([media, w, h]) => `${media} max(${w}, calc(${ratio.toFixed(3)} * ${h}))`.trim()).join(", ");

export function fit(src: string | undefined, ...boxes: Box[]) {
  return fitCrop(src, 0, ...boxes);
}

/** Same, for boxes that are never wider than `widest` (width / height): Sanity then leaves out the hidden sides. */
export function fitCrop(src: string | undefined, widest: number, ...boxes: Box[]) {
  if (!src) return { src };
  const sanity = /^https:\/\/cdn\.sanity\.io\/.*-(\d+)x(\d+)\.\w+\?/.exec(src);
  if (sanity) {
    const url = new URL(src);
    const fixed = Number(url.searchParams.get("h")) ? Number(url.searchParams.get("w")) / Number(url.searchParams.get("h")) : 0;
    const H = Number(sanity[2]);
    let W = Number(sanity[1]), crop = 0;
    if (fixed) { crop = fixed; W = Math.min(W, Math.round(H * fixed)); }
    else if (widest && W / H > widest) { crop = widest; W = Math.round(H * widest); }
    const ratio = crop || W / H;
    const at = (w: number) => {
      url.searchParams.set("w", String(w));
      if (crop) url.searchParams.set("h", String(Math.round(w / crop))); else url.searchParams.delete("h");
      return url.href;
    };
    const widths = [...STEPS.filter((w) => w < W * 0.9), Math.min(W, 1800)];
    return { src: at(Math.min(W, 1200)), srcSet: widths.map((w) => `${at(w)} ${w}w`).join(", "), sizes: sizes(ratio, boxes) };
  }
  const pic = LOCAL[nameOf(src)];
  if (!pic?.s.length) return { src };
  return { src, srcSet: [...pic.s, [pic.w, src] as const].map(([w, u]) => `${u} ${w}w`).join(", "), sizes: sizes(pic.w / pic.h, boxes) };
}

/** The upright cut-out for phones, for a <source> element. */
export function phoneCrop(src: string, ...boxes: Box[]) {
  const p = LOCAL[nameOf(src)]?.p;
  return p && { srcSet: p.map(([w, u]) => `${u} ${w}w`).join(", "), sizes: sizes(0.68, boxes) };
}
