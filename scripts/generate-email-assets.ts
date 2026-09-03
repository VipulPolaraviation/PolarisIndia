/**
 * Emits the enquiry-email artifacts the cPanel PHP endpoint fills in.
 *
 * The design lives in one place — src/lib/email-template.ts. This renders it in
 * token mode so PHP only has to escape values and substitute, which keeps the
 * statically hosted site and the Node dev route visually identical.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { PARAGRAPH_STYLE, renderEnquiryEmail } from "../src/lib/email-template";

async function main() {
  const outDir = path.resolve(process.cwd(), process.argv[2] ?? "out", "api");
  
  const { subject, html, text } = renderEnquiryEmail(
    { name: "", email: "", phone: "", message: "" },
    { template: true, withLogo: true },
  );
  
  await mkdir(outDir, { recursive: true });
  await Promise.all([
    writeFile(path.join(outDir, "email-template.html"), html, "utf8"),
    writeFile(path.join(outDir, "email-template.txt"), text, "utf8"),
    writeFile(path.join(outDir, "email-subject.txt"), subject, "utf8"),
    writeFile(
      path.join(outDir, "email-paragraph.html"),
      `<p style="${PARAGRAPH_STYLE}">{{TEXT}}</p>`,
      "utf8",
    ),
  ]);
  
  console.log(`email artifacts -> ${path.relative(process.cwd(), outDir)}`);
  for (const token of ["{{NAME}}", "{{EMAIL}}", "{{PHONE}}", "{{MESSAGE_HTML}}", "{{STAMP}}", "{{PREHEADER}}"]) {
    if (!html.includes(token)) throw new Error(`token missing from generated HTML: ${token}`);
  }
  if (!html.includes("<!--PHONE_START-->")) throw new Error("phone markers missing");
  console.log("all tokens present");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
