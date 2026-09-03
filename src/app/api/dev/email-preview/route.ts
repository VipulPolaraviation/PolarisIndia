import { renderEnquiryEmail } from "@/lib/email-template";

/**
 * Development-only preview of the enquiry email, so the template can be
 * eyeballed in a browser instead of guessed at. Returns 404 in production.
 */
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }

  const url = new URL(request.url);
  const withLogo = url.searchParams.get("logo") !== "0";

  const { html } = renderEnquiryEmail(
    {
      name: url.searchParams.get("name") ?? "Vipul Kumar",
      email: url.searchParams.get("email") ?? "vipul.kumar@polarisaviation.in",
      phone: url.searchParams.get("phone") ?? "+91 9811775737",
      message:
        url.searchParams.get("message") ??
        "We operate two ATR 72-600s under an NSOP and are planning to add a third aircraft next quarter.\n\nWe need help with the operational approvals and the continuing airworthiness documentation, and a review of our SMS before the next DGCA audit.\n\nCould we set up a call this week?",
    },
    { withLogo, receivedAt: "2 Sep 2026, 11:42 am" },
  );

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
