/**
 * Pre-converts the generated hero images to WebP.
 *
 * Why this exists: on a static host there is no `next/image` optimiser, and
 * `next.config.ts` sets `images: { unoptimized: true }` for the export. Without
 * this step visitors download the original 1.4-2.0 MB PNGs. Doing the
 * conversion at build time gets the same saving with no server involved.
 *
 * Scope is deliberately just public/images/generated-heroes/: those seven PNGs
 * are 12 MB of the 15 MB in public/, and they are all referenced from the
 * single file src/config/hero-images.ts, so switching them over is a seven-line
 * diff. The remaining photographs are already 95-245 KB JPEGs and are not worth
 * the churn of rewriting references across every component.
 *
 * Originals are left in place as the source of truth — deploy excludes them
 * from the upload rather than deleting them here.
 *
 *   node scripts/optimize-images.mjs [--quality 74] [--check]
 *
 * --check verifies every .webp exists and is newer than its .png, then exits
 * non-zero if not. Used by the build so a stale conversion cannot ship.
 */
import { readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

const HERO_DIR = path.join(process.cwd(), "public", "images", "generated-heroes");

const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const qualityArg = args.indexOf("--quality");
// 74 keeps these photographic renders visually indistinguishable at hero size
// while landing around 10% of the PNG weight. Raise it if banding shows in the
// sky gradients, which is the first thing to degrade on these particular images.
const quality = qualityArg === -1 ? 74 : Number(args[qualityArg + 1]);

if (!Number.isFinite(quality) || quality < 1 || quality > 100) {
  console.error(`Invalid --quality: ${args[qualityArg + 1]}`);
  process.exit(1);
}

if (!existsSync(HERO_DIR)) {
  console.error(`Not found: ${HERO_DIR}`);
  process.exit(1);
}

const pngs = readdirSync(HERO_DIR)
  .filter((f) => f.toLowerCase().endsWith(".png"))
  .sort();

if (pngs.length === 0) {
  console.error(`No PNGs in ${HERO_DIR}`);
  process.exit(1);
}

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

if (checkOnly) {
  const stale = [];
  for (const png of pngs) {
    const webp = png.replace(/\.png$/i, ".webp");
    const pngPath = path.join(HERO_DIR, png);
    const webpPath = path.join(HERO_DIR, webp);
    if (!existsSync(webpPath)) {
      stale.push(`${webp} is missing`);
    } else if (statSync(webpPath).mtimeMs < statSync(pngPath).mtimeMs) {
      stale.push(`${webp} is older than ${png}`);
    }
  }
  if (stale.length > 0) {
    console.error("Hero WebP files are not up to date:");
    for (const s of stale) console.error(`  - ${s}`);
    console.error("\nRun: node scripts/optimize-images.mjs");
    process.exit(1);
  }
  console.log(`✓ all ${pngs.length} hero WebP files are current`);
  process.exit(0);
}

let totalBefore = 0;
let totalAfter = 0;

console.log(`Converting ${pngs.length} hero images to WebP (quality ${quality})\n`);

for (const png of pngs) {
  const pngPath = path.join(HERO_DIR, png);
  const webpPath = pngPath.replace(/\.png$/i, ".webp");

  const before = statSync(pngPath).size;

  // No resize: these are all 1672x941, which is already the size they are
  // displayed at. Downscaling would be a second, separate decision.
  await sharp(pngPath).webp({ quality, effort: 6 }).toFile(webpPath);

  const after = statSync(webpPath).size;
  totalBefore += before;
  totalAfter += after;

  const saved = (100 * (1 - after / before)).toFixed(1);
  console.log(
    `  ${png.replace(/\.png$/, "").padEnd(30)} ${kb(before).padStart(8)} -> ${kb(after).padStart(7)}  (-${saved}%)`,
  );
}

const savedPct = (100 * (1 - totalAfter / totalBefore)).toFixed(1);
console.log(
  `\n  ${"TOTAL".padEnd(30)} ${kb(totalBefore).padStart(8)} -> ${kb(totalAfter).padStart(7)}  (-${savedPct}%)`,
);
console.log(
  `\nNext: src/config/hero-images.ts must reference the .webp files for this to take effect.`,
);
