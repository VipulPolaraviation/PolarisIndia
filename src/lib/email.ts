import { readFile } from "node:fs/promises";
import path from "node:path";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { LOGO_CID, renderEnquiryEmail } from "@/lib/email-template";
import type { ContactPayload } from "@/types";

/**
 * Contact form delivery, via Resend.
 *
 * Server-only — never import this from a client component, or the API key ends
 * up in the browser bundle. The client posts to /api/contact instead.
 *
 * Environment (see .env.example):
 * - RESEND_API_KEY     required; without it nothing is sent and the route says so
 * - CONTACT_TO_EMAIL   optional; defaults to siteConfig.email
 * - CONTACT_FROM_EMAIL optional; defaults to Resend's shared testing sender
 */

/** Resend's shared sender. Works with no DNS set-up, but only delivers to the
 *  address that owns the Resend account — fine for testing, not for launch. */
const DEFAULT_FROM = " Polaris Aviation <onboarding@resend.dev>";

/** Small dark-ink lockup, inlined so the header shows the real logo. */
const LOGO_PATH = path.join(process.cwd(), "public", "logo", "polaris_lockup_email.png");

/**
 * Reads an env var, treating blank as unset.
 *
 * `??` alone is not enough: `CONTACT_FROM_EMAIL=` in a .env file is an empty
 * string, not undefined, so it passed straight through as `from: ""` and Resend
 * answered "validation_error: The domain is invalid".
 */
function envOrDefault(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

export type SendResult =
  | { ok: true; id: string }
  | { ok: false; reason: "unconfigured" | "provider"; detail: string };

/**
 * The logo travels as an inline (cid:) attachment rather than an <img> URL,
 * because the site is not deployed yet — and base64 data: URIs are blocked by
 * Gmail and Outlook. If the file cannot be read the template falls back to a
 * type-set wordmark, so a packaging quirk can never stop an enquiry sending.
 */
async function loadLogo(): Promise<string | null> {
  try {
    return (await readFile(LOGO_PATH)).toString("base64");
  } catch {
    return null;
  }
}

export async function sendContactEmail(payload: ContactPayload): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    return {
      ok: false,
      reason: "unconfigured",
      detail: "RESEND_API_KEY is not set, so no email was sent.",
    };
  }

  const to = envOrDefault(process.env.CONTACT_TO_EMAIL, siteConfig.email);
  const from = envOrDefault(process.env.CONTACT_FROM_EMAIL, DEFAULT_FROM);

  const logo = await loadLogo();
  const { subject, html, text } = renderEnquiryEmail(payload, { withLogo: logo !== null });

  try {
    const { data, error } = await new Resend(apiKey).emails.send({
      from,
      to,
      subject,
      // Replying in the inbox goes straight back to the visitor.
      replyTo: payload.email,
      text,
      html,
      ...(logo
        ? {
            attachments: [
              {
                filename: "polaris-lockup.png",
                content: logo,
                contentType: "image/png",
                contentId: LOGO_CID,
              },
            ],
          }
        : {}),
    });

    if (error) {
      return { ok: false, reason: "provider", detail: `${error.name}: ${error.message}` };
    }

    return { ok: true, id: data?.id ?? "" };
  } catch (cause) {
    // Network failure, bad key shape, provider outage.
    return {
      ok: false,
      reason: "provider",
      detail: cause instanceof Error ? cause.message : "Unknown transport error",
    };
  }
}
