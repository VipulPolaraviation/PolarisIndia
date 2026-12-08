/**
 * Builds the site as static HTML for S3 + CloudFront.
 *
 * Differs from build-static.mjs (cPanel) in three ways:
 *   - No PHP. The contact form posts to /api/contact, which CloudFront routes
 *     to a Lambda instead of to a route handler. That is the default value of
 *     NEXT_PUBLIC_CONTACT_ENDPOINT, so nothing needs overriding.
 *   - No .htaccess. There is no Apache; CloudFront handles caching and clean
 *     URLs (see deploy/aws-static/cloudfront-function.js).
 *   - The hero PNGs are stripped from out/. src/config/hero-images.ts points at
 *     the .webp versions, so shipping the 12 MB of originals would be paying to
 *     store and serve files nothing references.
 *
 * The api/ directory is still parked during the build for the same reason as
 * the cPanel script: `output: "export"` refuses to build POST route handlers,
 * and those routes are needed for local development.
 *
 *   node scripts/build-s3.mjs
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
// Parked OUTSIDE src/app: Next only ignores folders prefixed with "_", and it
// happily routed a dot-prefixed one.
const parkedDir = path.join(root, ".api-parked");
const outDir = path.join(root, "out");

let parked = false;

function park() {
  if (existsSync(apiDir)) {
    if (existsSync(parkedDir)) {
      throw new Error(
        `${parkedDir} already exists — a previous static build was interrupted. ` +
          `Move it back to src/app/api before retrying.`,
      );
    }
    renameSync(apiDir, parkedDir);
    parked = true;
  }
}

function restore() {
  if (parked && existsSync(parkedDir)) {
    if (existsSync(apiDir)) rmSync(apiDir, { recursive: true, force: true });
    renameSync(parkedDir, apiDir);
    parked = false;
  }
}

// Restore the route handlers whatever happens next — an interrupted build must
// not leave the working tree without its API routes.
for (const signal of ["SIGINT", "SIGTERM", "uncaughtException"]) {
  process.on(signal, (error) => {
    restore();
    if (error instanceof Error) console.error(error);
    process.exit(1);
  });
}

function run(command, args, env = {}) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: { ...process.env, ...env },
    shell: process.platform === "win32",
  });
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed`);
}

function dirSize(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    total += entry.isDirectory() ? dirSize(p) : statSync(p).size;
  }
  return total;
}

try {
  // Refuse to ship a stale conversion: hero-images.ts references .webp, so an
  // out-of-date or missing file would 404 on the live site.
  run("node", ["scripts/optimize-images.mjs", "--check"]);

  // Same reasoning for the responsive variants: the export has no image
  // optimiser, so every width in a srcset must already exist on disk. A stale
  // manifest would point srcset entries at files that 404.
  run("node", ["scripts/build-image-variants.mjs", "--check"]);

  rmSync(outDir, { recursive: true, force: true });

  // Drop the route types the *Node* build generated.
  //
  // tsconfig.json hardcodes ".next/types/**/*.ts" and ".next/dev/types/**/*.ts"
  // in `include`, so they are type-checked no matter which distDir this build
  // uses. They contain a generated import for every route handler, including
  // the two under src/app/api that park() is about to move aside — leaving
  // them in place fails the build with:
  //   .next/dev/types/validator.ts: error TS2307: Cannot find module
  //   '../../../src/app/api/contact/route.js'
  // Only shows up when .next is warm, which is why a cold checkout builds fine
  // and the second build of the day does not. The next Node build regenerates
  // them, so this costs nothing but a little type-checking time.
  for (const generated of [".next/types", ".next/dev/types"]) {
    rmSync(path.join(root, generated), { recursive: true, force: true });
  }

  park();

  run("npx", ["next", "build"], { BUILD_TARGET: "static" });

  if (!existsSync(outDir)) {
    throw new Error("next build did not produce out/ — is output:'export' active?");
  }

  // Drop the unreferenced PNG originals from the upload.
  const heroOut = path.join(outDir, "images", "generated-heroes");
  let stripped = 0;
  if (existsSync(heroOut)) {
    for (const f of readdirSync(heroOut)) {
      if (f.toLowerCase().endsWith(".png")) {
        const p = path.join(heroOut, f);
        stripped += statSync(p).size;
        rmSync(p);
      }
    }
  }

  console.log(`\n✓ static build ready in out/`);
  console.log(`  size:     ${(dirSize(outDir) / 1048576).toFixed(1)} MB`);
  if (stripped > 0) {
    console.log(`  stripped: ${(stripped / 1048576).toFixed(1)} MB of unreferenced hero PNGs`);
  }
  console.log(`\n  deploy with: ./deploy/aws-static/deploy.sh`);
} finally {
  restore();
}
