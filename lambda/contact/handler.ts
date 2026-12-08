/**
 * Contact form endpoint as a Lambda, for the S3 + CloudFront deployment.
 *
 * This is the same logic as src/app/api/contact/route.ts, which stays in place
 * for `next dev` and the EC2/Node deployment. Only the request and response
 * plumbing differs: a Lambda Function URL event instead of a Web `Request`, and
 * a plain status/headers/body object instead of `NextResponse`.
 *
 * Everything underneath is imported unchanged — `sendContactEmail` and
 * `validateContact` are framework-agnostic, so the validation rules, the email
 * template and the Resend call cannot drift between the two deployments.
 *
 * `sendContactEmail` reads the inline logo from
 * `process.cwd()/public/logo/polaris_lockup_email.png`. In Lambda cwd is
 * /var/task, so build.sh places the file at public/logo/ inside the zip and the
 * path resolves with no change to email.ts. If it ever fails to read, the
 * template falls back to a type-set wordmark rather than failing the send.
 */
import { sendContactEmail } from "@/lib/email";
import { validateContact } from "@/lib/validators";
import type { ContactPayload } from "@/types";

/** Bodies larger than this are a bot, not an enquiry. Matches route.ts. */
const MAX_MESSAGE = 5000;

interface FunctionUrlEvent {
  requestContext?: { http?: { method?: string } };
  headers?: Record<string, string | undefined>;
  body?: string;
  isBase64Encoded?: boolean;
}

/**
 * Header CloudFront injects on every origin request, matched against
 * ORIGIN_SECRET below. This is what keeps the function URL from being an open
 * endpoint.
 *
 * Why not IAM auth? A function URL with AuthType AWS_IAM behind CloudFront OAC
 * cannot serve a browser form. AWS documents that "if you use PUT or POST
 * methods with your Lambda function URL, your user must provide a signed
 * payload to CloudFront — Lambda doesn't support unsigned payloads", i.e. the
 * visitor's browser would have to SigV4-sign the request body. It cannot. With
 * AuthType AWS_IAM every POST through CloudFront returned 403, which the
 * distribution's error mapping then served as the HTML 404 page.
 *
 * So the URL is AuthType NONE and this shared secret is the access control.
 * The value is the stack's own UUID, injected by CloudFront as an origin custom
 * header — a viewer cannot set it, because CloudFront overwrites any
 * same-named header from the client.
 */
const SECRET_HEADER = "x-origin-secret";

interface LambdaResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

function json(statusCode: number, payload: unknown): LambdaResponse {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      // This endpoint is reached through CloudFront on the same origin as the
      // site, so no CORS headers are needed. It must never be cached.
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(payload),
  };
}

export async function handler(event: FunctionUrlEvent): Promise<LambdaResponse> {
  // Reject anything that did not arrive through our CloudFront distribution.
  // Compared with a constant-time-ish check rather than ===, so a caller cannot
  // learn the secret one character at a time from response timing.
  const expected = process.env.ORIGIN_SECRET?.trim();
  if (expected) {
    const supplied = event.headers?.[SECRET_HEADER] ?? "";
    let mismatch = supplied.length ^ expected.length;
    for (let i = 0; i < supplied.length; i++) {
      mismatch |= supplied.charCodeAt(i) ^ expected.charCodeAt(i % expected.length);
    }
    if (mismatch !== 0) {
      console.warn("[contact] rejected a request with no/incorrect origin secret");
      return json(403, { error: "Forbidden." });
    }
  }

  if ((event.requestContext?.http?.method ?? "POST").toUpperCase() !== "POST") {
    return json(405, { error: "Method not allowed." });
  }

  let payload: Partial<ContactPayload> & { botField?: string };

  try {
    // Function URLs base64-encode the body when the content type looks binary;
    // decode defensively rather than assuming it never happens.
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body ?? "", "base64").toString("utf8")
      : (event.body ?? "");
    payload = JSON.parse(raw);
  } catch {
    return json(400, { error: "Malformed request body." });
  }

  // Honeypot: a real person never fills a field they cannot see. Answer 200 so
  // the bot believes it succeeded and does not retry.
  if (payload.botField) {
    return json(200, { ok: true });
  }

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return json(422, { errors });
  }

  if ((payload.message ?? "").length > MAX_MESSAGE) {
    return json(422, { errors: { message: "That message is too long." } });
  }

  const result = await sendContactEmail({
    name: payload.name!.trim(),
    email: payload.email!.trim(),
    phone: payload.phone?.trim(),
    message: payload.message!.trim(),
  });

  if (!result.ok) {
    // Log the real cause to CloudWatch for the operator; tell the visitor only
    // that it failed, so a provider message never leaks to the browser.
    console.error(`[contact] send failed (${result.reason}): ${result.detail}`);

    return json(result.reason === "unconfigured" ? 503 : 502, {
      error:
        result.reason === "unconfigured"
          ? "Email delivery is not configured yet."
          : "We could not send your message. Please try again, or email us directly.",
    });
  }

  return json(200, { ok: true });
}
