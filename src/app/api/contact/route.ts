/**
 * Contact form endpoint.
 *
 * No delivery channel has been configured yet. To go live, set
 * CONTACT_WEBHOOK_URL to an endpoint that accepts a JSON POST (for example a
 * form service, Slack/Teams webhook, or your own mail relay). Until then the
 * endpoint answers 503 so visitors are never told a message was sent when it
 * was not.
 */

const LIMITS = { name: 120, email: 160, company: 120, subject: 160, message: 4000 } as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without forwarding them.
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

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return Response.json(
      { error: "Our online inquiry form is not yet available. Please check back soon." },
      { status: 503 },
    );
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, receivedAt: new Date().toISOString(), source: "website-contact-form" }),
  }).catch(() => null);

  if (!res?.ok) {
    return Response.json({ error: "We couldn’t send your message just now. Please try again later." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
