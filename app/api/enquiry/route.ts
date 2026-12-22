import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = {
  type?: "contact" | "training";
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
  message?: string;
  website?: string; // honeypot
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill this hidden field. Pretend success.
  if (body.website) return NextResponse.json({ ok: true });

  const name = (body.name || "").trim().slice(0, 120);
  const phone = (body.phone || "").trim().slice(0, 40);
  const email = (body.email || "").trim().slice(0, 160);
  const interest = (body.interest || "").trim().slice(0, 160);
  const message = (body.message || "").trim().slice(0, 4000);
  const type = body.type === "training" ? "Training enquiry" : "General enquiry";

  if (!name || (!phone && !email)) {
    return NextResponse.json({ ok: false, error: "Please provide your name and a phone number or email." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: "Email is not configured yet. Please use WhatsApp." }, { status: 503 });
  }

  const html = `
    <h2>${esc(type)}: ${esc(interest || "Website")}</h2>
    <p><strong>Name:</strong> ${esc(name)}</p>
    <p><strong>Phone:</strong> ${esc(phone || "n/a")}</p>
    <p><strong>Email:</strong> ${esc(email || "n/a")}</p>
    <p><strong>Message:</strong></p>
    <p>${esc(message || "(none)").replace(/\n/g, "<br/>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL || "TimeDrive Website <onboarding@resend.dev>",
      to: [process.env.ENQUIRY_TO_EMAIL || "hello@timedrive.com"],
      reply_to: email || undefined,
      subject: `${type} from ${name}${interest ? ` – ${interest}` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: "Could not send your enquiry. Please try WhatsApp." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
