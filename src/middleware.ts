import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const PROTECTED_PATHS = ["/dashboard", "/history", "/complete-profile"];

const redirectTo = (req: NextRequest, pathname: string): NextResponse => {
  const url = req.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url);
};

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const pathname = req.nextUrl.pathname;
  const isProtectedPath = PROTECTED_PATHS.some((path) => pathname.startsWith(path));

  if (!token) {
    if (isProtectedPath) return redirectTo(req, "/");
    return NextResponse.next();
  }

  const hasCompletedProfile = Boolean(token.name);

  if (!hasCompletedProfile && pathname !== "/complete-profile") {
    return redirectTo(req, "/complete-profile");
  }

  if (hasCompletedProfile && (pathname === "/" || pathname === "/complete-profile")) {
    return redirectTo(req, "/dashboard");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/history", "/complete-profile"],
};
