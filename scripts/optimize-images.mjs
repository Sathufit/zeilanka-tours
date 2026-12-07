// Resizes everything in public/images to WebP at each width next/image asks for,
// and builds the 1200x630 social share image. Runs automatically before `next build`.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { site } from "../content/site.ts";

const widths = JSON.parse(fs.readFileSync("lib/image-widths.json", "utf8"));
const allWidths = [...widths.imageSizes, ...widths.deviceSizes];
const SRC = "public/images";
const OUT = "public/optimized";

// Fail early, with a readable message, if site.ts names a photo that isn't there.
const referenced = new Set(JSON.stringify(site).match(/\/images\/[^"]+/g) ?? []);
const missing = [...referenced].filter((p) => !fs.existsSync(path.join("public", p)));
if (missing.length) {
  console.error(`\ncontent/site.ts uses photos that are not in public/images:\n  ${missing.join("\n  ")}\n`);
  process.exit(1);
}

const isFresh = (out, src) => fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs;

const heroPhotos = [site.hero.photo.src, site.hero.mobilePhotoSrc];
let made = 0;
const claimed = new Map();
for (const rel of fs.readdirSync(SRC, { recursive: true })) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(rel)) continue;
  const src = path.join(SRC, rel);
  const base = rel.replace(/\.[^.]+$/, "");
  if (claimed.has(base)) {
    console.error(`\n${rel} and ${claimed.get(base)} share a name. Rename one of them.\n`);
    process.exit(1);
  }
  claimed.set(base, rel);
  fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true });
  // The hero decides how fast the page feels, so it also gets AVIF (WebP stays as the fallback).
  const formats = heroPhotos.includes(`/images/${rel}`) ? ["webp", "avif"] : ["webp"];
  for (const format of formats) {
    for (const width of allWidths) {
      const out = path.join(OUT, `${base}-${width}.${format}`);
      if (isFresh(out, src)) continue;
      await sharp(src)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .toFormat(format, { quality: format === "avif" ? 42 : 66 })
        .toFile(out);
      made++;
    }
  }
}

// Always rebuilt: site.ts may point at a different photo since last time.
await sharp(path.join("public", site.seo.shareImage.src))
  .rotate()
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile("public/share.jpg");

console.log(`Images ready (${made} new files).`);
