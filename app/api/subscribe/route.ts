import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const NOTIFY_EMAIL = "kycom91@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const { email, type } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const subject =
      type === "prompt"
        ? `[Prompt Shop] New $5 signup: ${email}`
        : `[Prompt Shop] New $37 request: ${email}`;

    const html =
      type === "prompt"
        ? `<p><strong>${email}</strong> signed up for the <strong>$5 Car Reel Prompt Pack</strong>.</p>`
        : `<p><strong>${email}</strong> requested the <strong>$37 Done For You</strong> service.</p>`;

    await resend.emails.send({
      from: "Prompt Shop <onboarding@resend.dev>",
      to: NOTIFY_EMAIL,
      subject,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("subscribe error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
