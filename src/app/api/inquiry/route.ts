import { NextResponse } from "next/server";

const clean = (v: unknown, max = 500) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (body.company) return NextResponse.json({ ok: true }); // honeypot: bots fill this in

  const d = {
    name: clean(body.name, 100), email: clean(body.email, 150), phone: clean(body.phone, 40),
    from: clean(body.from, 20), to: clean(body.to, 20), group: clean(body.group, 5),
    interest: Array.isArray(body.interest) ? body.interest.slice(0, 20).map((x) => clean(x, 80)).join(", ") : clean(body.interest, 200), budget: clean(body.budget, 40),
    requests: String(body.requests ?? "").trim().slice(0, 2000),
  };
  const groupNum = Number(d.group);
  if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || !d.from || !(groupNum >= 1 && groupNum <= 50)) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const text = [
    `Name: ${d.name}`, `Email: ${d.email}`, `Phone/WhatsApp: ${d.phone || "-"}`,
    `Dates: ${d.from}${d.to ? " to " + d.to : ""}`, `Group size: ${d.group}`,
    `Interested in: ${d.interest || "-"}`, `Budget: ${d.budget || "-"}`, "", d.requests || "(no special requests)",
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[inquiry] Email not configured. Enquiry received:\n" + text);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "Email is not set up yet." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM || "Awesome Tours <onboarding@resend.dev>",
      to: [to], reply_to: d.email, subject: `New enquiry from ${d.name}`, text,
    }),
  });
  if (!res.ok) {
    console.error("[inquiry] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Could not send. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
