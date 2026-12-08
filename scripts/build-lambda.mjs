/**
 * Bundles lambda/contact/handler.ts into a deployable zip.
 *
 * esbuild resolves the "@/*" paths from tsconfig.json and inlines the resend
 * SDK, so the zip has no node_modules and no install step at deploy time.
 *
 * The logo is copied to public/logo/ inside the zip because src/lib/email.ts
 * reads it from `process.cwd()/public/logo/polaris_lockup_email.png`, and cwd
 * in Lambda is /var/task. Keeping the path identical means email.ts is shared
 * verbatim between this and the Node deployment.
 *
 *   node scripts/build-lambda.mjs
 *
 * Output: dist/lambda/contact.zip  (handler = index.handler, runtime nodejs22.x)
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const stage = path.join(root, "dist", "lambda", "stage");
const zipPath = path.join(root, "dist", "lambda", "contact.zip");
const logoRel = path.join("public", "logo", "polaris_lockup_email.png");

function run(command, args, opts = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", cwd: root, ...opts });
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed`);
}

rmSync(path.join(root, "dist", "lambda"), { recursive: true, force: true });
mkdirSync(stage, { recursive: true });

// --------------------------------------------------------------------- bundle
// .mjs extension is what tells the nodejs22.x runtime to load this as ESM.
console.log("Bundling handler...");
run(path.join(root, "node_modules", ".bin", "esbuild"), [
  "lambda/contact/handler.ts",
  "--bundle",
  "--platform=node",
  "--target=node22",
  "--format=esm",
  "--tsconfig=tsconfig.json",
  "--log-level=warning",
  `--outfile=${path.join(stage, "index.mjs")}`,
]);

// ----------------------------------------------------------------- the logo
const logoSrc = path.join(root, logoRel);
if (!existsSync(logoSrc)) {
  throw new Error(
    `Missing ${logoRel}. email.ts reads it at runtime; without it the enquiry ` +
      `email falls back to a type-set wordmark instead of the logo.`,
  );
}
mkdirSync(path.join(stage, "public", "logo"), { recursive: true });
cpSync(logoSrc, path.join(stage, logoRel));

// ------------------------------------------------------------------------ zip
// -X strips extra file attributes so the zip hashes identically across machines,
// which keeps CloudFormation from seeing a phantom code change on every build.
console.log("Zipping...");
run("zip", ["-q", "-r", "-X", zipPath, "."], { cwd: stage });

const kb = (statSync(zipPath).size / 1024).toFixed(0);
console.log(`\n✓ dist/lambda/contact.zip  (${kb} KB)`);
console.log(`  handler: index.handler   runtime: nodejs22.x`);
