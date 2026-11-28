import { validateContact, type ContactPayload } from "@/lib/contact-schema";

/**
 * Contact form endpoint.
 *
 * Email delivery uses Resend's HTTP API when RESEND_API_KEY and
 * CONTACT_TO_EMAIL are set (see .env.example). Swap `deliver()` for another
 * provider if preferred. The endpoint only returns success when the provider
 * confirms the message was accepted.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function deliver(data: ContactPayload): Promise<{ ok: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Website enquiries <onboarding@resend.dev>";
  if (!apiKey || !to) return { ok: false, reason: "not_configured" };

  const rows: [string, string | undefined][] = [
    ["Full name", data.fullName],
    ["Business", data.businessName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Website", data.website],
    ["Services", data.services.join(", ")],
    ["Monthly budget", data.budget],
    ["Package interest", data.packageInterest],
  ];
  const html = `<h2>New website enquiry</h2><table>${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v!)}</td></tr>`)
    .join("")}</table><p><strong>Message</strong></p><p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: `Website enquiry from ${data.fullName}`, html }),
  });
  return res.ok ? { ok: true } : { ok: false, reason: `provider_${res.status}` };
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, message: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Spam protection: honeypot field and minimum fill time.
  if (body.company_url || (typeof body.elapsedMs === "number" && body.elapsedMs < 3000)) {
    return Response.json({ ok: false, message: "Your submission could not be processed. Please try again." }, { status: 400 });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return Response.json({ ok: false, message: "Please check the highlighted fields.", errors: result.errors }, { status: 422 });
  }

  try {
    const sent = await deliver(result.data);
    if (!sent.ok) {
      console.error("[contact] delivery failed:", sent.reason);
      return Response.json(
        { ok: false, message: "Sorry, we couldn’t send your message right now. Please try again later." },
        { status: sent.reason === "not_configured" ? 503 : 502 },
      );
    }
  } catch (err) {
    console.error("[contact] delivery error", err);
    return Response.json({ ok: false, message: "Sorry, we couldn’t send your message right now. Please try again later." }, { status: 502 });
  }

  return Response.json({ ok: true, message: "Thanks, your enquiry has been sent. We’ll be in touch soon." });
}
