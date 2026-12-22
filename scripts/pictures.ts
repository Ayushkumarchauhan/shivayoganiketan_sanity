import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import type { Plugin } from "vite";

// Runs during "npm run build". For every photo in src/assets/site it also makes smaller copies, so a
// phone does not download the picture of a large screen. The browser picks the right one
// (see src/app/components/picture.ts). Nothing to do when you replace a photo: the copies are made again.

const DIR = "src/assets/site";
const WIDTHS = [480, 800, 1200];
const QUALITY = 80;
/** Upright cut-outs for phones: the parts at the sides that a phone never shows are left out. */
const PHONE_CROPS: Record<string, number> = { "home-hero-tree-pose-mountains": 0.68 };

export function pictures(): Plugin {
  let build = false, ssr = false;
  return {
    name: "pictures",
    configResolved(c) { build = c.command === "build"; ssr = !!c.build.ssr; },
    resolveId: (id) => (id === "virtual:pictures" ? "\0pictures" : null),
    async load(id) {
      if (id !== "\0pictures") return null;
      if (!build) return "export default {}"; // "npm run dev" shows the originals
      const map: Record<string, { w: number; h: number; s: [number, string][]; p?: [number, string][] }> = {};
      await Promise.all(readdirSync(DIR).filter((f) => f.endsWith(".webp")).sort().map(async (file) => {
        const name = file.slice(0, -5), original = readFileSync(join(DIR, file));
        const hash = createHash("sha256").update(original).update(String(QUALITY)).digest("hex").slice(0, 8);
        const { width: w = 0, height: h = 0 } = await sharp(original).metadata();
        const save = async (width: number, crop?: number) => {
          const path = `assets/${name}-${crop ? "phone-" : ""}${width}.${hash}.webp`;
          if (!ssr) {
            let img = sharp(original);
            if (crop) img = img.extract({ left: Math.round((w - h * crop) / 2), top: 0, width: Math.round(h * crop), height: h });
            this.emitFile({ type: "asset", fileName: path, source: await img.resize(width).webp({ quality: QUALITY, effort: 6 }).toBuffer() });
          }
          return [width, `/${path}`] as [number, string];
        };
        map[name] = { w, h, s: await Promise.all(WIDTHS.filter((x) => x < w * 0.87).map((x) => save(x))) };
        const crop = PHONE_CROPS[name];
        if (crop) {
          const full = Math.round(h * crop);
          map[name].p = await Promise.all([Math.round(full * 0.7), full].map((x) => save(x, crop)));
        }
      }));
      return `export default ${JSON.stringify(Object.fromEntries(Object.entries(map).sort()))}`;
    },
  };
}
