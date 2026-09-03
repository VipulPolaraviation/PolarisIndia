import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";
import { validateContact } from "@/lib/validators";
import type { ContactPayload } from "@/types";

/** Bodies larger than this are a bot, not an enquiry. */
const MAX_MESSAGE = 5000;

export async function POST(request: Request) {
  let payload: Partial<ContactPayload> & { botField?: string };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  // Honeypot: a real person never fills a field they cannot see. Answer 200 so
  // the bot believes it succeeded and does not retry.
  if (payload.botField) {
    return NextResponse.json({ ok: true });
  }

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  if ((payload.message ?? "").length > MAX_MESSAGE) {
    return NextResponse.json(
      { errors: { message: "That message is too long." } },
      { status: 422 },
    );
  }

  const result = await sendContactEmail({
    name: payload.name!.trim(),
    email: payload.email!.trim(),
    phone: payload.phone?.trim(),
    message: payload.message!.trim(),
  });

  if (!result.ok) {
    // Log the real cause for the server operator; tell the visitor only that it
    // failed, so a provider message never leaks to the browser.
    console.error(`[contact] send failed (${result.reason}): ${result.detail}`);

    return NextResponse.json(
      {
        error:
          result.reason === "unconfigured"
            ? "Email delivery is not configured yet."
            : "We could not send your message. Please try again, or email us directly.",
      },
      { status: result.reason === "unconfigured" ? 503 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
