import { createHash } from "node:crypto";
import { SERVICES } from "../../../data/saltData";

export const runtime = "nodejs";

const RECIPIENT = "getsalt@saltworldwide.in";
const SUBJECT = "New Website Enquiry | SALT";
const MAX_BODY_BYTES = 24_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_PER_INSTANCE = 50;
const attempts = new Map<string, { count: number; expires: number }>();
let instanceLimit = { count: 0, expires: 0 };

const reply = (status: number, message: string) =>
  Response.json({ ok: status === 200, message }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

function withinLimit(request: Request) {
  const now = Date.now();
  // Vercel/other hosting proxies must strip untrusted forwarding headers.
  // This is a best-effort per-process limiter, not a distributed WAF.
  const client = (request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") || "unknown").trim().slice(0, 128);
  for (const [key, value] of attempts) {
    if (value.expires <= now) attempts.delete(key);
  }
  if (instanceLimit.expires <= now) instanceLimit = { count: 0, expires: now + WINDOW_MS };
  if (instanceLimit.count >= MAX_PER_INSTANCE) return false;
  const entry = attempts.get(client) ?? { count: 0, expires: now + WINDOW_MS };
  if (entry.count >= MAX_PER_IP) return false;
  entry.count++;
  attempts.set(client, entry);
  instanceLimit.count++;
  return true;
}

async function readBody(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError();
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

function field(value: unknown, max: number): string | null {
  if (typeof value !== "string" || value.length > max) return null;
  return value.trim();
}

const validEmail = (value: string) =>
  /^[^\s@<>,;:\x00-\x1f]+@[^\s@<>,;:\x00-\x1f]+\.[^\s@<>,;:\x00-\x1f]+$/.test(value);

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return reply(403, "This enquiry must be submitted from the SALT website.");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, "Please submit the enquiry using the website form.");
  }
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      const requestHost = request.headers.get("x-forwarded-host")?.split(",")[0].trim()
        || request.headers.get("host") || new URL(request.url).host;
      if (originHost !== requestHost) return reply(403, "This enquiry must be submitted from the SALT website.");
    } catch {
      return reply(403, "Invalid request origin.");
    }
  }

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return reply(error instanceof RangeError ? 413 : 400, "Please check your enquiry and try again.");
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return reply(400, "Please check your enquiry and try again.");
  }
  const input = body as Record<string, unknown>;
  const firstName = field(input.firstName, 100);
  const lastName = field(input.lastName, 100);
  const email = field(input.email, 254);
  const message = field(input.message, 4000);
  const allowed = new Set(SERVICES.map((service) => service.title));
  if (
    !firstName || lastName === null || !email || !validEmail(email) ||
    message === null || input.companyWebsite !== "" ||
    !Array.isArray(input.services) || input.services.length > allowed.size ||
    !input.services.every((service) => typeof service === "string" && allowed.has(service))
  ) {
    return reply(400, "Please check your name, email address and enquiry details.");
  }
  const services = [...new Set<string>(input.services)];
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!key || !from) {
    return reply(503, "Online enquiries are temporarily unavailable. Please email us directly.");
  }
  if (!withinLimit(request)) return reply(429, "Too many enquiries. Please wait before trying again.");

  // User-provided data is plain text, never a mail header, HTML or recipient.
  const text = [
    "New enquiry from the SALT Worldwide website",
    "",
    "Name: " + [firstName, lastName].filter(Boolean).join(" "),
    "Email: " + email,
    "Services interested in: " + (services.join(", ") || "Not specified"),
    "",
    "Message:",
    message || "Not provided",
  ].join("\n");

  // Identical payload retries are deduplicated by Resend for 24 hours.
  const hash = createHash("sha256").update(JSON.stringify([from, RECIPIENT, text])).digest("hex");
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": "salt-enquiry/" + hash,
      },
      body: JSON.stringify({ from, to: [RECIPIENT], subject: SUBJECT, reply_to: email, text }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
      redirect: "error",
    });
    if (!result.ok) {
      // Never log provider payloads, credentials, or visitor data.
      console.warn("SALT contact email rejected: HTTP", result.status);
      return reply(502, "We couldn't send your enquiry. Please try again or email us directly.");
    }
    const accepted = await result.json();
    if (typeof accepted?.id !== "string" || !accepted.id) {
      return reply(502, "We couldn't confirm your enquiry. Please try again or email us directly.");
    }
    return reply(200, "Thank you. Your brief has been submitted to SALT.");
  } catch {
    console.warn("SALT contact email request failed.");
    return reply(502, "We couldn't confirm your enquiry. Please try again or email us directly.");
  }
}
