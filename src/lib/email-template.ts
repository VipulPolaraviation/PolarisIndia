import { siteConfig } from "@/config/site";
import type { ContactPayload } from "@/types";

/**
 * The enquiry notification email.
 *
 * Email HTML is not web HTML: Outlook on Windows renders through Word, and
 * Gmail is unreliable about <style> blocks. So everything here is table-based
 * with inline styles — no flexbox, no grid, no CSS variables, no rem, and
 * nothing load-bearing in a <style> block. border-radius and box-shadow are
 * used decoratively only; Outlook drops them and the layout still holds.
 *
 * Poppins cannot load in Gmail or Outlook, so the stack leads with the
 * geometric-sans faces those platforms do have and falls back to the system UI
 * font — close to the brand, never a serif surprise.
 */

const FONT =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";

const C = {
  page: "#eef2f9",
  card: "#ffffff",
  band: "#081228",
  accent: "#0658f5",
  ink: "#081228",
  body: "#52555f",
  muted: "#8b8fa2",
  line: "#e7edf7",
  panel: "#f7f9fe",
  bandMuted: "#9fb0cd",
} as const;

/** Content id the logo is attached under; referenced as cid: in the markup. */
export const LOGO_CID = "polaris-lockup";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Style for one message paragraph; shared with the PHP endpoint via a build artifact. */
export const PARAGRAPH_STYLE = `margin:0 0 12px;font-family:${FONT};font-size:14px;line-height:1.65;color:${C.body}`;

/** Visitors type paragraphs; email clients collapse newlines. */
function toParagraphs(message: string): string {
  return escapeHtml(message)
    .split(/\n{2,}/)
    .map((block) => `<p style="${PARAGRAPH_STYLE}">${block.replace(/\n/g, "<br />")}</p>`)
    .join("");
}

/** The three configured address lines as one tidy string. */
function fullAddress(): string {
  return [siteConfig.address.line1, siteConfig.address.line2, siteConfig.address.line3]
    .join(" ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/,\s*$/, "");
}

function detailRow(label: string, valueHtml: string): string {
  return `
    <tr>
      <td style="padding:0 0 14px">
        <div style="font-family:${FONT};font-size:11px;font-weight:600;letter-spacing:0.09em;text-transform:uppercase;color:${C.muted};padding-bottom:3px">${label}</div>
        <div style="font-family:${FONT};font-size:15px;line-height:1.4;color:${C.ink}">${valueHtml}</div>
      </td>
    </tr>`;
}

export interface RenderOptions {
  /** Set false when the logo could not be attached, to fall back to type. */
  withLogo?: boolean;
  /** Injected so the template stays deterministic and testable. */
  receivedAt?: string;
  /**
   * Emit {{TOKENS}} instead of real values, and wrap the optional phone row in
   * marker comments. Used to generate the artifact the cPanel PHP endpoint
   * fills in, so the static host and the Node route share one design.
   */
  template?: boolean;
}

export function renderEnquiryEmail(payload: ContactPayload, options: RenderOptions = {}) {
  const { withLogo = true, receivedAt, template = false } = options;
  const name = template ? "{{NAME}}" : escapeHtml(payload.name);
  const email = template ? "{{EMAIL}}" : escapeHtml(payload.email);
  const phone = template ? "{{PHONE}}" : payload.phone ? escapeHtml(payload.phone) : null;
  const phoneHref = template ? "{{PHONE_HREF}}" : (phone ?? "").replace(/[^\d+]/g, "");
  const messageHtml = template ? "{{MESSAGE_HTML}}" : toParagraphs(payload.message);

  const stamp = template
    ? "{{STAMP}}"
    : receivedAt ??
    new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

  const subject = template ? "Website enquiry — {{NAME}}" : `Website enquiry — ${payload.name}`;

  // Shown as the preview line in the inbox list, before anyone opens it.
  const preheader = template
    ? "{{PREHEADER}}"
    : escapeHtml(
        `${payload.name} · ${payload.email}${payload.phone ? ` · ${payload.phone}` : ""} — ${payload.message
          .replace(/\s+/g, " ")
          .slice(0, 110)}`,
      );

  const brand = withLogo
    ? `<img src="cid:${LOGO_CID}" width="170" height="35" alt="${escapeHtml(
        siteConfig.legalName,
      )}" style="display:block;border:0;outline:none;text-decoration:none;height:35px;width:170px" />`
    : `<div style="font-family:${FONT};font-size:19px;font-weight:700;letter-spacing:0.06em;color:#ffffff;text-transform:uppercase"> Polaris Aviation </div>`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="x-apple-disable-message-reformatting" />
<meta name="color-scheme" content="light only" />
<meta name="supported-color-schemes" content="light only" />
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:${C.page};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all">${preheader}</div>

<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:${C.page};border-collapse:collapse">
  <tr>
    <td align="center" style="padding:28px 12px">

      <!--[if mso | IE]><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" align="center"><tr><td><![endif]-->
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;max-width:600px;background-color:${C.card};border:1px solid ${C.line};border-radius:14px;border-collapse:separate;overflow:hidden">

        <!-- brand band -->
        <tr>
          <td style="background-color:${C.band};padding:22px 28px">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse">
              <tr>
                <td align="left" valign="middle">${brand}</td>
                <td align="right" valign="middle" style="font-family:${FONT};font-size:10px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${C.bandMuted};white-space:nowrap">Website enquiry</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr><td style="background-color:${C.accent};height:4px;line-height:4px;font-size:0">&nbsp;</td></tr>

        <!-- heading -->
        <tr>
          <td style="padding:30px 28px 6px">
            <h1 style="margin:0;font-family:${FONT};font-size:21px;line-height:1.3;font-weight:700;color:${C.ink}">New enquiry from the website</h1>
            <p style="margin:8px 0 0;font-family:${FONT};font-size:12px;color:${C.muted}">Received ${escapeHtml(
              stamp,
            )} IST</p>
          </td>
        </tr>

        <!-- contact details -->
        <tr>
          <td style="padding:22px 28px 4px">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse">
              ${detailRow("From", name)}
              ${detailRow(
                "Email",
                `<a href="mailto:${email}" style="color:${C.accent};text-decoration:none">${email}</a>`,
              )}
              ${
                template
                  ? `<!--PHONE_START-->${detailRow(
                      "Phone",
                      `<a href="tel:${phoneHref}" style="color:${C.accent};text-decoration:none">${phone}</a>`,
                    )}<!--PHONE_END-->`
                  : phone
                    ? detailRow(
                        "Phone",
                        `<a href="tel:${phoneHref}" style="color:${C.accent};text-decoration:none">${phone}</a>`,
                      )
                    : ""
              }
            </table>
          </td>
        </tr>

        <!-- message -->
        <tr>
          <td style="padding:8px 28px 0">
            <div style="font-family:${FONT};font-size:11px;font-weight:600;letter-spacing:0.09em;text-transform:uppercase;color:${C.muted};padding-bottom:8px">Message</div>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background-color:${C.panel};border-left:3px solid ${C.accent};border-radius:0 8px 8px 0">
              <tr><td style="padding:16px 18px">${messageHtml}</td></tr>
            </table>
          </td>
        </tr>

        <!-- reply action -->
        <tr>
          <td style="padding:26px 28px 4px">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate">
              <tr>
                <td align="center" bgcolor="${C.accent}" style="border-radius:8px">
                  <a href="mailto:${email}?subject=${encodeURIComponent(
                    `Re: your enquiry to ${siteConfig.name}`,
                  )}" style="display:inline-block;padding:13px 26px;font-family:${FONT};font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px">Reply to ${name}</a>
                </td>
              </tr>
            </table>
            <p style="margin:12px 0 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted}">Replying to this email also reaches ${name} directly — their address is set as the reply-to.</p>
          </td>
        </tr>

        <!-- footer -->
        <tr>
          <td style="padding:24px 28px 26px">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse">
              <tr><td style="border-top:1px solid ${C.line};height:1px;line-height:1px;font-size:0">&nbsp;</td></tr>
            </table>
            <p style="margin:16px 0 0;font-family:${FONT};font-size:11px;line-height:1.6;color:${C.muted}">
              Sent automatically by the contact form on ${escapeHtml(siteConfig.urlLabel)}.<br />
              ${escapeHtml(siteConfig.legalName)}<br />
              ${escapeHtml(fullAddress())}
            </p>
          </td>
        </tr>
      </table>
      <!--[if mso | IE]></td></tr></table><![endif]-->

      <p style="margin:16px 0 0;font-family:${FONT};font-size:11px;color:${C.muted}">${escapeHtml(
        siteConfig.tagline.toUpperCase(),
      )}</p>
    </td>
  </tr>
</table>
</body>
</html>`;

  const text = [
    `NEW ENQUIRY FROM THE WEBSITE`,
    `Received ${stamp} IST`,
    ``,
    `From:  ${template ? "{{NAME}}" : payload.name}`,
    `Email: ${template ? "{{EMAIL}}" : payload.email}`,
    ...(template
      ? ["<!--PHONE_START-->Phone: {{PHONE}}<!--PHONE_END-->"]
      : payload.phone
        ? [`Phone: ${payload.phone}`]
        : []),
    ``,
    `Message:`,
    template ? "{{MESSAGE_TEXT}}" : payload.message,
    ``,
    `--`,
    `Sent automatically by the contact form on ${siteConfig.urlLabel}.`,
    `${siteConfig.legalName}, ${fullAddress()}`,
    `Reply to this email to reach ${template ? "{{NAME}}" : payload.name} directly.`,
  ].join("\n");

  return { subject, html, text };
}
