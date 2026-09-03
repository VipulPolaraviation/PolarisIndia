/**
 * Proves the PHP endpoint and the Node route produce the same email.
 *
 * PHP cannot be executed in this dev environment, so this re-implements
 * contact.php's substitution steps exactly — escape, paragraph split, phone
 * markers, token replace — against the generated artifacts, then diffs the
 * result against renderEnquiryEmail(). Any divergence means the two delivery
 * paths have drifted.
 *
 * Run: npx tsx scripts/verify-email-parity.ts [outDir]
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderEnquiryEmail } from "../src/lib/email-template";
import type { ContactPayload } from "../src/types";

const STAMP = "3 Sep 2026, 4:05 pm";

/** htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') */
function phpEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function applyPhone(body: string, phone: string, stripLine = false): string {
  if (phone === "") {
    return body.replace(
      stripLine
        ? /<!--PHONE_START-->[\s\S]*?<!--PHONE_END-->\r?\n?/g
        : /<!--PHONE_START-->[\s\S]*?<!--PHONE_END-->/g,
      "",
    );
  }
  return body
    .replace(/<!--PHONE_START-->|<!--PHONE_END-->/g, "")
    .replace(/\{\{PHONE_HREF\}\}/g, phpEscape(phone.replace(/[^\d+]/g, "")))
    .replace(/\{\{PHONE\}\}/g, phpEscape(phone));
}

async function renderLikePhp(dir: string, payload: ContactPayload) {
  const read = (file: string) => readFile(path.join(dir, "api", file), "utf8");
  const [template, textTemplate, subjectTemplate, paragraph] = await Promise.all([
    read("email-template.html"),
    read("email-template.txt"),
    read("email-subject.txt"),
    read("email-paragraph.html"),
  ]);

  const phone = payload.phone ?? "";

  const messageHtml = payload.message
    .split(/\r?\n(?:\r?\n)+/)
    .map((block) => paragraph.trim().replace("{{TEXT}}", phpEscape(block).replace(/\r?\n/g, "<br />")))
    .join("");

  const preheader =
    `${payload.name} · ${payload.email}${phone ? ` · ${phone}` : ""} — ` +
    payload.message.replace(/\s+/g, " ").slice(0, 110);

  let html = applyPhone(template, phone);
  html = html
    .replace(/\{\{NAME\}\}/g, phpEscape(payload.name))
    .replace(/\{\{EMAIL\}\}/g, phpEscape(payload.email))
    .replace(/\{\{MESSAGE_HTML\}\}/g, messageHtml)
    .replace(/\{\{STAMP\}\}/g, phpEscape(STAMP))
    .replace(/\{\{PREHEADER\}\}/g, phpEscape(preheader));

  let text = applyPhone(textTemplate, phone, true);
  text = text
    .replace(/\{\{NAME\}\}/g, payload.name)
    .replace(/\{\{EMAIL\}\}/g, payload.email)
    .replace(/\{\{MESSAGE_TEXT\}\}/g, payload.message)
    .replace(/\{\{STAMP\}\}/g, STAMP)
    .replace(/<!--PHONE_START-->|<!--PHONE_END-->/g, "");

  return {
    subject: subjectTemplate.trim().replace(/\{\{NAME\}\}/g, payload.name),
    html,
    text,
  };
}

function firstDifference(a: string, b: string): string {
  let i = 0;
  while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++;
  if (i === a.length && i === b.length) return "identical";
  return [
    `diverges at char ${i}`,
    `  node: ${JSON.stringify(a.slice(Math.max(0, i - 70), i + 70))}`,
    `  php : ${JSON.stringify(b.slice(Math.max(0, i - 70), i + 70))}`,
  ].join("\n");
}

async function main() {
  const dir = path.resolve(process.cwd(), process.argv[2] ?? "out");

  const cases: { label: string; payload: ContactPayload }[] = [
    {
      label: "with phone, multi-paragraph",
      payload: {
        name: "Vipul Kumar",
        email: "vipul.kumar@polarisaviation.in",
        phone: "+91 9818700817",
        message: "First paragraph.\n\nSecond one with a\nhard break.\n\nThird.",
      },
    },
    {
      label: "no phone, single line",
      payload: {
        name: "Anita Rao",
        email: "anita@example.com",
        message: "We need an NSOP renewal.",
      },
    },
    {
      label: "hostile input (escaping)",
      payload: {
        name: `Bobby <b>"Tables"</b> & Co`,
        email: "bobby@example.com",
        phone: "+91 (98) 187-00817",
        message: `<script>alert('xss')</script>\n\nAmpersands & "quotes" 'single' <tags>`,
      },
    },
  ];

  let failures = 0;

  for (const { label, payload } of cases) {
    const node = renderEnquiryEmail(payload, { withLogo: true, receivedAt: STAMP });
    const php = await renderLikePhp(dir, payload);

    for (const part of ["subject", "html", "text"] as const) {
      const result = firstDifference(node[part], php[part]);
      const ok = result === "identical";
      if (!ok) failures++;
      console.log(`${ok ? "✓" : "✗"} ${label} — ${part}${ok ? "" : `\n${result}`}`);
    }

    // The escaping case must not leave raw script tags anywhere.
    if (label.startsWith("hostile") && /<script>/i.test(php.html)) {
      failures++;
      console.log("✗ hostile input left an unescaped <script> in the PHP output");
    }
  }

  console.log(failures === 0 ? "\nPHP and Node render byte-identical emails." : `\n${failures} mismatch(es)`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
