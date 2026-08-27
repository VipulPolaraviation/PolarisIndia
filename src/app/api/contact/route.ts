import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validators";
import type { ContactPayload } from "@/types";

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<ContactPayload>;
  const errors = validateContact(payload);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // Delivery (SMTP / CRM / inbox) is wired in a later milestone.
  return NextResponse.json({ ok: true });
}
