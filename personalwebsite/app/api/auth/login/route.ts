import { cookies } from "next/headers";
import { AUTH_COOKIE, AUTH_VALUE, AUTH_MAX_AGE } from "@/lib/auth";

export async function POST(request: Request) {
  const { email, password } = await request.json().catch(() => ({}));

  const valid =
    typeof email === "string" &&
    typeof password === "string" &&
    email.trim().toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase() &&
    password === process.env.ADMIN_PASSWORD;

  if (!valid) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, AUTH_VALUE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: AUTH_MAX_AGE,
  });

  return Response.json({ ok: true });
}
