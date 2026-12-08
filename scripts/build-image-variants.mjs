/**
 * Pre-renders every photograph at the widths next/image will ask for, and
 * writes the manifest the custom loader reads.
 *
 * WHY THIS EXISTS
 *
 * The site is a static export. It used to set `images: { unoptimized: true }`,
 * which does more than skip the optimiser: it stops next/image emitting a
 * `srcset` at all. Every device got the same single file — a phone downloaded
 * the desktop picture, and a 2560px screen upscaled a 2000px one. There was no
 * width at which both were right.
 *
 * So the widths are built ahead of time instead. `src/lib/image-loader.ts`
 * maps a requested width to the nearest variant at or above it, the browser
 * picks from the srcset, and each screen downloads the size it can actually
 * show.
 *
 * The file at the original path stays the largest variant, so nothing is
 * duplicated and a referenced path is never broken.
 *
 *   node scripts/build-image-variants.mjs [--check]
 *
 * --check verifies the manifest matches what is on disk and exits non-zero if
 * not, so a stale manifest cannot ship.
 */
import { readdirSync, statSync, existsSync, writeFileSync, readFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const manifestPath = path.join(root, "src", "lib", "image-variants.json");

// Must stay in step with images.deviceSizes + images.imageSizes in next.config.ts.
export const LADDER = [256, 384, 512, 640, 828, 1080, 1280, 1600, 1920, 2560];

// generated-heroes holds the retired AI renders; og/ is a share card that is
// never rendered through next/image.
const SKIP_DIRS = new Set(["generated-heroes", "og"]);
const VARIANT_RE = /-w\d+\.(webp|jpg|jpeg|png)$/;

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...walk(full));
    } else if (/\.(webp|jpg|jpeg|png)$/i.test(entry.name) && !VARIANT_RE.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const checkOnly = process.argv.includes("--check");
const masters = walk(imagesDir).sort();
const manifest = {};
let written = 0;
let bytes = 0;

for (const master of masters) {
  const meta = await sharp(master).metadata();
  const webPath = "/" + path.relative(path.join(root, "public"), master).split(path.sep).join("/");
  // Only widths the master can actually supply. Upscaling would add bytes and
  // no detail, so the master is the top of the ladder.
  const widths = LADDER.filter((w) => w < meta.width);
  widths.push(meta.width);
  manifest[webPath] = widths;

  if (checkOnly) continue;

  const ext = path.extname(master);
  const base = master.slice(0, -ext.length);
  for (const w of widths) {
    if (w === meta.width) continue; // that is the master itself
    const dest = `${base}-w${w}${ext}`;
    if (existsSync(dest) && statSync(dest).mtimeMs >= statSync(master).mtimeMs) continue;
    const pipeline = sharp(master).resize(w, null, { kernel: "lanczos3" });
    const info = await (ext === ".webp"
      ? pipeline.webp({ quality: 86, effort: 6 })
      : ext === ".png"
        ? pipeline.png({ compressionLevel: 9 })
        : pipeline.jpeg({ quality: 86, mozjpeg: true })
    ).toFile(dest);
    written++;
    bytes += info.size;
  }
}

if (checkOnly) {
  const onDisk = JSON.stringify(manifest, Object.keys(manifest).sort(), 2);
  const saved = existsSync(manifestPath) ? readFileSync(manifestPath, "utf8").trim() : "";
  if (saved !== onDisk.trim()) {
    console.error("image-variants.json is stale. Run: npm run images:variants");
    process.exit(1);
  }
  let missing = 0;
  for (const [webPath, widths] of Object.entries(manifest)) {
    const abs = path.join(root, "public", webPath.slice(1));
    const ext = path.extname(abs);
    for (const w of widths.slice(0, -1)) {
      if (!existsSync(`${abs.slice(0, -ext.length)}-w${w}${ext}`)) missing++;
    }
  }
  if (missing) {
    console.error(`${missing} image variant(s) missing. Run: npm run images:variants`);
    process.exit(1);
  }
  console.log(`✓ ${masters.length} images, variants and manifest current`);
  process.exit(0);
}

writeFileSync(manifestPath, JSON.stringify(manifest, Object.keys(manifest).sort(), 2) + "\n");
console.log(
  `✓ ${masters.length} images, ${written} new variant(s), ` +
  `${(bytes / 1024 / 1024).toFixed(2)} MB written\n` +
  `✓ ${path.relative(root, manifestPath)}`,
);
