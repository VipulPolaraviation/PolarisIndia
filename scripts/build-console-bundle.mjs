/**
 * Packages everything needed to deploy this site through the AWS *console*,
 * with no CLI and no access keys.
 *
 * Why: the deploying user may only ever have console access, possibly on
 * someone else's machine. This produces one zip to carry over, containing the
 * CloudFormation template, the Lambda bundle, the built site, and the runbook.
 *
 *   node scripts/build-console-bundle.mjs
 *
 * Output: dist/polaris-aws-console-bundle.zip
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const stage = path.join(root, "dist", "console-bundle");
const zipPath = path.join(root, "dist", "polaris-aws-console-bundle.zip");

function run(command, args, opts = {}) {
  const r = spawnSync(command, args, { stdio: "inherit", cwd: root, ...opts });
  if (r.status !== 0) throw new Error(`${command} ${args.join(" ")} failed`);
}

// The bundle must never ship a stale build — someone following the runbook has
// no way to tell that out/ was from last week.
console.log("Building site and Lambda from source...");
run("node", ["scripts/build-s3.mjs"]);
run("node", ["scripts/build-lambda.mjs"]);

for (const required of ["out", "dist/lambda/contact.zip", "deploy/aws-static/template.yaml"]) {
  if (!existsSync(path.join(root, required))) throw new Error(`Missing ${required}`);
}

rmSync(stage, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });

// "site" rather than "out": the runbook tells the reader to upload the CONTENTS
// of this folder, and a name that describes itself reduces the chance of the
// folder itself being uploaded as a top-level key prefix.
cpSync(path.join(root, "out"), path.join(stage, "site"), { recursive: true });
cpSync(path.join(root, "dist", "lambda", "contact.zip"), path.join(stage, "contact-lambda.zip"));
cpSync(path.join(root, "deploy", "aws-static", "template.yaml"), path.join(stage, "template.yaml"));
cpSync(path.join(root, "deploy", "aws-static", "iam-policy.json"), path.join(stage, "iam-policy.json"));

if (existsSync(path.join(root, "deploy", "aws-static", "CONSOLE-RUNBOOK.md"))) {
  cpSync(
    path.join(root, "deploy", "aws-static", "CONSOLE-RUNBOOK.md"),
    path.join(stage, "README-FIRST.md"),
  );
}

const fileCount = spawnSync("bash", ["-c", `find "${path.join(stage, "site")}" -type f | wc -l`], {
  encoding: "utf8",
}).stdout.trim();

writeFileSync(
  path.join(stage, "MANIFEST.txt"),
  [
    `Polaris Aviation — AWS console deployment bundle`,
    `Generated: ${new Date().toISOString()}`,
    ``,
    `  template.yaml         CloudFormation template (step 2)`,
    `  contact-lambda.zip    contact form function code (step 3)`,
    `  site/                 ${fileCount} files to upload to S3 (step 4)`,
    `  iam-policy.json       least-privilege policy for the deploying user (step 1)`,
    `  README-FIRST.md       the runbook — follow this`,
    ``,
    `Nothing here contains credentials or secrets.`,
    `The Resend API key is typed into the CloudFormation form in step 2.`,
    ``,
  ].join("\n"),
);

console.log("Zipping bundle...");
run("zip", ["-q", "-r", "-X", zipPath, "."], { cwd: stage });

console.log(`\n✓ dist/polaris-aws-console-bundle.zip  (${(statSync(zipPath).size / 1048576).toFixed(1)} MB)`);
console.log(`  site files: ${fileCount}`);
console.log(`\n  Carry this to whichever machine has AWS console access.`);
