import nodemailer, { type Transporter } from "nodemailer";

/**
 * Contact form endpoint: emails each inquiry to the company inbox.
 *
 * Delivery uses Google Workspace's SMTP relay (smtp-relay.gmail.com), which
 * is locked to the server's static IP in the Google Admin console, so no
 * password is stored on the server. Configure in .env.production:
 *
 *   SMTP_HOST=smtp-relay.gmail.com
 *   SMTP_PORT=587
 *   CONTACT_TO=info@solomoncapital.jp
 *   CONTACT_FROM=info@solomoncapital.jp
 *   # Optional, only if using an app password instead of IP-based relay:
 *   # SMTP_USER=...
 *   # SMTP_PASS=...
 *
 * Until SMTP_HOST and CONTACT_TO are set, the endpoint answers 503 so visitors
 * are never told a message was sent when it was not.
 */

const LIMITS = { name: 120, email: 160, company: 120, subject: 160, message: 4000 } as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Basic per-IP rate limit (in memory; resets when the server restarts).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

let transporter: Transporter | null = null;
function getTransporter() {
  if (transporter) return transporter;
  const port = Number(process.env.SMTP_PORT ?? 587);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    name: process.env.SMTP_HELO_NAME ?? "solomoncapital.jp",
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
  });
  return transporter;
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending them.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const data: Record<string, string> = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const v = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    if (v.length > max) return Response.json({ error: `The ${key} field is too long.` }, { status: 400 });
    data[key] = v;
  }
  if (!data.name || !data.subject || !data.message) {
    return Response.json({ error: "Please complete all required fields." }, { status: 400 });
  }
  if (!EMAIL.test(data.email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO;
  if (!process.env.SMTP_HOST || !to) {
    return Response.json(
      { error: "Our online inquiry form is not yet available. Please check back soon." },
      { status: 503 },
    );
  }

  if (rateLimited(clientIp(request))) {
    return Response.json(
      { error: "You’ve sent several messages in a short time. Please try again a little later." },
      { status: 429 },
    );
  }

  const from = process.env.CONTACT_FROM ?? to;
  const receivedAt = new Date().toLocaleString("en-GB", { timeZone: "Asia/Tokyo" });
  const text = [
    `New inquiry from the website (received ${receivedAt} JST)`,
    "",
    `Name:    ${data.name}`,
    `Email:   ${data.email}`,
    `Company: ${data.company || "—"}`,
    `Subject: ${data.subject}`,
    "",
    "Message:",
    data.message,
    "",
    "—",
    "Reply directly to this email to respond to the sender.",
  ].join("\n");

  try {
    await getTransporter().sendMail({
      from: { name: "Solomon Capital Website", address: from },
      to,
      replyTo: { name: oneLine(data.name), address: data.email },
      subject: `[Website inquiry] ${oneLine(data.subject)}`,
      text,
    });
  } catch (err) {
    console.error("[contact] send failed:", err instanceof Error ? err.message : err);
    return Response.json({ error: "We couldn’t send your message just now. Please try again later." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
