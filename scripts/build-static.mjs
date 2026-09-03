/**
 * Builds the site as static HTML for cPanel/Apache hosting.
 *
 * Why a script rather than just `next build`: `output: "export"` refuses to
 * build POST route handlers, and this app has two API routes. They are needed
 * for local development (the contact form and the email preview), so instead of
 * deleting them the directory is moved aside for the duration of the export and
 * restored afterwards — including on failure or Ctrl-C.
 *
 * The result in out/ is a complete public_html: exported pages, the PHP contact
 * endpoint, the generated email template artifacts, the inline logo, and
 * .htaccess.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
// Parked OUTSIDE src/app: Next only ignores folders prefixed with "_",
// and it happily routed a dot-prefixed one.
const parkedDir = path.join(root, ".api-parked");
const outDir = path.join(root, "out");
const deployDir = path.join(root, "deploy", "cpanel");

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

// Restore the route handlers whatever happens next.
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

try {
  rmSync(outDir, { recursive: true, force: true });
  park();

  run("npx", ["next", "build"], {
    BUILD_TARGET: "static",
    // The exported form posts to the PHP endpoint instead of a Node route.
    NEXT_PUBLIC_CONTACT_ENDPOINT: "/api/contact.php",
  });

  if (!existsSync(outDir)) {
    throw new Error("next build did not produce out/ — is output:'export' active?");
  }

  // The email design, rendered once in token mode for the PHP endpoint.
  run("npx", ["tsx", "scripts/generate-email-assets.ts", "out"]);

  const apiOut = path.join(outDir, "api");
  mkdirSync(apiOut, { recursive: true });
  cpSync(path.join(deployDir, "contact.php"), path.join(apiOut, "contact.php"));
  cpSync(
    path.join(root, "public", "logo", "polaris_lockup_email.png"),
    path.join(apiOut, "polaris_lockup_email.png"),
  );
  cpSync(path.join(deployDir, ".htaccess"), path.join(outDir, ".htaccess"));

  // Long-cache rules only inside this site's own asset folders, so the root
  // .htaccess (which Apache inherits everywhere) cannot affect neighbouring
  // apps in public_html.
  for (const folder of ["_next", "images", "logo"]) {
    const target = path.join(outDir, folder);
    if (existsSync(target)) {
      cpSync(path.join(deployDir, "assets.htaccess"), path.join(target, ".htaccess"));
    }
  }

  // The email design and the PHP substitution must stay in step.
  run("npx", ["tsx", "scripts/verify-email-parity.ts", "out"]);

  console.log("\n✓ static build ready in out/");
  console.log("  see deploy/cpanel/README.md for the upload steps");
  console.log("  upload the CONTENTS of out/ into public_html (including .htaccess)");
  console.log("  then place polaris-config.php one level above public_html");
} finally {
  restore();
}
