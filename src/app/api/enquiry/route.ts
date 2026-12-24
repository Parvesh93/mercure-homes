import { NextResponse } from "next/server";

export const runtime = "nodejs";

const clean = (value: unknown, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  try {
    if (Number(request.headers.get("content-length") || 0) > 15000) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    const data = await request.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return NextResponse.json({ error: "Invalid enquiry." }, { status: 400 });
    }
    // Hidden field used to reject low-effort spam without bothering real visitors.
    if (clean(data.website, 200)) {
      return NextResponse.json({ ok: true });
    }
    const name = clean(data.name, 120);
    const phone = clean(data.phone, 35);
    const email = clean(data.email, 180);
    const projectType = clean(data.projectType, 160);
    const source = clean(data.source, 100);
    const message = clean(data.message, 3000);
    const marketing = data.marketing === true;

    if (!name || !/^[+\d()\s-]{10,35}$/.test(phone) || phone.replace(/\D/g, "").length < 10 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !projectType) {
      return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const sender = process.env.ENQUIRY_FROM_EMAIL;
    const recipient = process.env.ENQUIRY_TO_EMAIL || "info@mercurehomes.com";
    if (!apiKey || !sender) {
      console.error("Mercure enquiry delivery is not configured.");
      return NextResponse.json({ error: "Online enquiries are temporarily unavailable. Please contact us by phone." }, { status: 503 });
    }
    const body = [
      "New Mercure Homes website enquiry", "",
      "Name: " + name,
      "Phone: " + phone,
      "Email: " + email,
      "Project type: " + projectType,
      "How they heard about us: " + (source || "Not specified"),
      "Message: " + (message || "Not provided"),
      "Marketing updates requested: " + (marketing ? "Yes" : "No"),
    ].join("\n");
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: sender, to: [recipient],
        reply_to: email,
        subject: "New Mercure Homes enquiry - " + projectType.replace(/[\r\n]/g, " "),
        text: body,
      }),
      signal: AbortSignal.timeout(12000),
      cache: "no-store",
    });
    if (!result.ok) {
      console.error("Mercure enquiry email provider returned status", result.status);
      return NextResponse.json({ error: "We could not submit your enquiry. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We could not submit your enquiry. Please try again." }, { status: 500 });
  }
}
