import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "sf-admin-session";
const SESSION_PAYLOAD = "sf-admin-v1";

function getAdminSecret(): string {
  return process.env.ADMIN_PW || process.env.NEXT_PUBLIC_ADMIN_PW || "";
}

function signToken(secret: string): string {
  return createHmac("sha256", secret).update(SESSION_PAYLOAD).digest("hex");
}

function verifyToken(token: string, secret: string): boolean {
  const expected = signToken(secret);
  const tokenBuf = Buffer.from(token);
  const expectedBuf = Buffer.from(expected);
  if (tokenBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(tokenBuf, expectedBuf);
}

export async function GET(request: NextRequest) {
  const secret = getAdminSecret();
  if (!secret) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  const token = request.cookies.get(COOKIE_NAME)?.value || "";
  if (!verifyToken(token, secret)) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true });
}

export async function POST(request: NextRequest) {
  try {
    const secret = getAdminSecret();
    if (!secret) {
      return NextResponse.json(
        { error: "Admin password not configured" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const password = typeof body?.password === "string" ? body.password : "";

    const pwBuf = Buffer.from(password);
    const secretBuf = Buffer.from(secret);
    const matches =
      pwBuf.length === secretBuf.length && timingSafeEqual(pwBuf, secretBuf);

    if (!matches) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }

    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(COOKIE_NAME, signToken(secret), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
