import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "athersoft_dashboard_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 12;

export function normalizePassphrase(words: string[]) {
  return words
    .map((word) => word.trim().toLowerCase())
    .filter(Boolean)
    .join(" ");
}

export function verifyPassphrase(words: string[]) {
  const expected = process.env.DASHBOARD_PASSPHRASE;
  if (!expected) return false;

  const suppliedBuffer = Buffer.from(normalizePassphrase(words), "utf8");
  const expectedBuffer = Buffer.from(normalizePassphrase(expected.split(/\s+/)), "utf8");
  if (suppliedBuffer.length !== expectedBuffer.length) return false;
  return timingSafeEqual(suppliedBuffer, expectedBuffer);
}

function sign(value: string) {
  const secret = process.env.DASHBOARD_SESSION_SECRET;
  if (!secret) throw new Error("DASHBOARD_SESSION_SECRET is not configured");
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createSessionToken() {
  const payload = JSON.stringify({
    role: "admin",
    expiresAt: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
  });
  const encodedPayload = Buffer.from(payload).toString("base64url");
  return `${encodedPayload}.${sign(encodedPayload)}`;
}

export function verifySessionToken(token: string | undefined) {
  if (!token) return false;
  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) return false;

  let validSignature = false;
  try {
    const supplied = Buffer.from(signature, "base64url");
    const expected = Buffer.from(sign(encodedPayload), "base64url");
    validSignature =
      supplied.length === expected.length && timingSafeEqual(supplied, expected);
  } catch {
    return false;
  }

  if (!validSignature) return false;
  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    return payload.role === "admin" && payload.expiresAt > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export async function getDashboardSession() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

export async function setDashboardSession() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function clearDashboardSession() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}
