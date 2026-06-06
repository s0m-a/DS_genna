import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_COOKIE, AUTH_VALUE } from "@/lib/auth";

// Server-side gate for the admin area. Runs before the route renders, so the
// dashboard can never be reached without a valid auth cookie.
export function proxy(request: NextRequest) {
  const authed = request.cookies.get(AUTH_COOKIE)?.value === AUTH_VALUE;
  const { pathname } = request.nextUrl;

  // Protect the dashboard: bounce unauthenticated users to the login page.
  if (pathname.startsWith("/admin/dashboard") && !authed) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  // Already signed in? Skip the login page and go straight to the dashboard.
  if (pathname === "/admin" && authed) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/dashboard/:path*"],
};
