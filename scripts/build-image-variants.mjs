/**
 * Pre-renders every photograph at the widths next/image will ask for, under
 * CONTENT-ADDRESSED filenames, and writes the manifest the custom loader reads.
 *
 * WHY THIS EXISTS
 *
 * The site is a static export. It used to set `images: { unoptimized: true }`,
 * which does more than skip the optimiser: it stops next/image emitting a
 * `srcset` at all. Every device got the same single file — a phone downloaded
 * the desktop picture, and a 2560px screen upscaled it. There was no width at
 * which both were right.
 *
 * WHY THE NAMES CARRY A HASH
 *
 * Images are served with a month-long Cache-Control. While the filenames were
 * stable, replacing a photograph left every browser that had already fetched
 * the old one showing it for up to a month: the bytes on S3 were new, the URL
 * was not, so nothing asked for them. Invalidating CloudFront does not help —
 * that clears the edge, not the visitor's own cache.
 *
 * Each variant is therefore named `<base>-<hash>-w<width>.<ext>`, where the
 * hash comes from the master's bytes. New picture, new URL, no stale cache —
 * and the deploy can then serve them `immutable` for a year.
 *
 *   node scripts/build-image-variants.mjs [--check]
 *
 * --check verifies the manifest matches what is on disk and exits non-zero if
 * not, so a stale manifest cannot ship.
 */
import { readdirSync, statSync, existsSync, writeFileSync, readFileSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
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
// Matches both the hashed form and the older unhashed one, so a leftover from
// the previous scheme is treated as a variant to clean up, not as a master.
const VARIANT_RE = /-(?:[0-9a-f]{8}-)?w\d+\.(?:webp|jpg|jpeg|png)$/;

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

const hashOf = (file) =>
  createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 8);

const checkOnly = process.argv.includes("--check");
const masters = walk(imagesDir).sort();
const manifest = {};
let written = 0;
let removed = 0;
let bytes = 0;

for (const master of masters) {
  const meta = await sharp(master).metadata();
  const hash = hashOf(master);
  const webPath = "/" + path.relative(path.join(root, "public"), master).split(path.sep).join("/");
  // Only widths the master can actually supply; upscaling adds bytes and no
  // detail. The master's own width is the top of the ladder.
  const widths = LADDER.filter((w) => w < meta.width);
  widths.push(meta.width);
  manifest[webPath] = { h: hash, w: widths };

  if (checkOnly) continue;

  const ext = path.extname(master);
  const base = master.slice(0, -ext.length);
  const wanted = new Set(widths.map((w) => `${path.basename(base)}-${hash}-w${w}${ext}`));

  // Drop variants of this master from a previous version, so old pictures do
  // not linger in the bucket and keep being served.
  for (const entry of readdirSync(path.dirname(master))) {
    if (!VARIANT_RE.test(entry)) continue;
    if (!entry.startsWith(path.basename(base) + "-")) continue;
    const rest = entry.slice(path.basename(base).length + 1);
    if (!/^(?:[0-9a-f]{8}-)?w\d+\./.test(rest)) continue; // a different master sharing a prefix
    if (!wanted.has(entry)) {
      unlinkSync(path.join(path.dirname(master), entry));
      removed++;
    }
  }

  for (const w of widths) {
    const dest = `${base}-${hash}-w${w}${ext}`;
    if (existsSync(dest)) continue; // name encodes the content: present means current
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

// Sort by building a new object, NOT via stringify's second argument: as a
// replacer array that filters which KEYS survive, which silently drops the
// nested h/w fields and writes {} for every entry.
const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
const serialised = JSON.stringify(sorted, null, 2) + "\n";

if (checkOnly) {
  const saved = existsSync(manifestPath) ? readFileSync(manifestPath, "utf8") : "";
  if (saved.trim() !== serialised.trim()) {
    console.error("image-variants.json is stale. Run: npm run images:variants");
    process.exit(1);
  }
  let missing = 0;
  for (const [webPath, { h, w }] of Object.entries(manifest)) {
    const abs = path.join(root, "public", webPath.slice(1));
    const ext = path.extname(abs);
    for (const width of w) {
      if (!existsSync(`${abs.slice(0, -ext.length)}-${h}-w${width}${ext}`)) missing++;
    }
  }
  if (missing) {
    console.error(`${missing} image variant(s) missing. Run: npm run images:variants`);
    process.exit(1);
  }
  console.log(`✓ ${masters.length} images, variants and manifest current`);
  process.exit(0);
}

writeFileSync(manifestPath, serialised);
console.log(
  `✓ ${masters.length} images, ${written} new variant(s), ${removed} stale removed, ` +
  `${(bytes / 1024 / 1024).toFixed(2)} MB written\n` +
  `✓ ${path.relative(root, manifestPath)}`,
);
