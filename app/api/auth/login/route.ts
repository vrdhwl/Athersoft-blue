import { NextResponse } from "next/server";
import { setDashboardSession, verifyPassphrase } from "@/lib/dashboard-auth";

// Login accepts a server-held 10-word passphrase and creates an HttpOnly session cookie.
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    const url = new URL(request.url);
    if (origin !== url.origin) {
      return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
    }
  }

  if (!process.env.DASHBOARD_PASSPHRASE || !process.env.DASHBOARD_SESSION_SECRET) {
    return NextResponse.json(
      { error: "Dashboard authentication is not configured" },
      { status: 503 },
    );
  }

  let words: string[];
  try {
    const body = await request.json();
    words = Array.isArray(body.words) ? body.words : [];
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!verifyPassphrase(words)) {
    return NextResponse.json({ error: "Incorrect passphrase" }, { status: 401 });
  }

  await setDashboardSession();
  return NextResponse.json({ ok: true });
}
