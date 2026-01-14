import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  // In production: send email (Resend, SendGrid) or save to DB.
  // For now: just log it
  console.log("SANAA Contact Form:", body);

  return NextResponse.json({ ok: true });
}
