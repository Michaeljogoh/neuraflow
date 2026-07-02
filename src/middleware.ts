import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

const AUTH_ROUTES = ["/login", "/register"];

// Everything under (dashboard) — kept in sync with src/app/(dashboard)/**.
const PROTECTED_ROUTES = [
  "/workflows",
  "/audit-logs",
  "/credentials",
  "/executions",
  "/profile",
  "/settings",
  "/templates",
  "/usage",
];

/**
 * Runs at the edge, before any React rendering, so unauthenticated visitors
 * are redirected before a single byte of protected UI is produced. This is
 * an optimistic check on cookie *presence* only (no DB round trip), which is
 * why `requireAuth`/`requireUnauth` in `src/lib/auth-utils.ts` still validate
 * the session server-side as the source of truth.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = Boolean(getSessionCookie(request));

  const isProtectedRoute = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  if (isProtectedRoute && !hasSessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackURL", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const isAuthRoute = AUTH_ROUTES.some((route) => pathname === route);
  if (isAuthRoute && hasSessionCookie) {
    return NextResponse.redirect(new URL("/workflows", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/workflows/:path*",
    "/audit-logs/:path*",
    "/credentials/:path*",
    "/executions/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/templates/:path*",
    "/usage/:path*",
    "/login",
    "/register",
  ],
};
