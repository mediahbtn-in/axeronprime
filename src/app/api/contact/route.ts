import { NextResponse } from "next/server";
import { company } from "@/content/site";
import { sendEmail } from "@/lib/email";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactSchema, flattenErrors } from "@/lib/validation";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`contact:${ip}`, 5, 10 * 60_000).ok) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, fieldErrors: flattenErrors(parsed.error) }, { status: 422 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true, reference: "AP-0" }); // honeypot: silently accept

  const reference = `AP-${Date.now().toString(36).toUpperCase()}`;
  try {
    await sendEmail({
      to: process.env.CONTACT_TO_EMAIL || company.supportEmail,
      subject: `[Website enquiry ${reference}] ${d.topic}`,
      text: `Reference: ${reference}\nName: ${d.name}\nEmail: ${d.email}\nTopic: ${d.topic}\n\n${d.message}`,
      replyTo: d.email,
    });
  } catch (e) {
    console.error("[contact] delivery failed", e);
    return NextResponse.json({ ok: false, error: `We couldn't send your message right now. Please email ${company.supportEmail}.` }, { status: 502 });
  }
  return NextResponse.json({ ok: true, reference });
}
