import { NextResponse } from "next/server";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, delivered: false }, { status: 400 });
  }

  const read = (key: string, max: number) =>
    typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

  const website = read("website", 200);
  if (website) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const name = read("name", 80).replace(/[\r\n]/g, " ");
  const text = read("text", 8000);
  const locale = read("locale", 8);
  if (!name || text.length < 20) {
    return NextResponse.json({ ok: false, delivered: false }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[hearing] RESEND_API_KEY が未設定のためメールは送りません。");
    return NextResponse.json({ ok: true, delivered: false });
  }

  const toEmail = process.env.CONTACT_TO || "parasonho.jp@outlook.jp";
  const fromEmail = process.env.CONTACT_FROM || "onboarding@resend.dev";
  const safeText = escapeHtml(text);
  const html = `
    <div style="font-family:Arial,sans-serif;color:#123524;">
      <h2 style="color:#0d6938;">Para Sonho 事前ヒアリング</h2>
      <p style="color:#5c6560;">言語: ${escapeHtml(locale || "ja")}</p>
      <pre style="white-space:pre-wrap;font-family:Arial,sans-serif;line-height:1.6;">${safeText}</pre>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Para Sonho <${fromEmail}>`,
        to: [toEmail],
        subject: `【Para Sonho】事前ヒアリング：${name} 様`,
        html,
        text,
      }),
    });

    if (!res.ok) {
      console.error("[hearing] Resend error:", res.status);
      return NextResponse.json({ ok: true, delivered: false });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[hearing] fetch error:", err);
    return NextResponse.json({ ok: true, delivered: false });
  }
}
