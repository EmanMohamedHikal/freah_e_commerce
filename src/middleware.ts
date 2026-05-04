import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const { pathname, search } = request.nextUrl;

  const protectedRoutes = [
    "/checkout",
    "/wishlist",
    "/orders",
    "/profile", 
  ];

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  const isAuthPage =
    pathname === "/login" || pathname === "/register";

  if (!token && isProtected) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set("redirect", pathname + search);

    return NextResponse.redirect(loginUrl);
  }

  if (token && isAuthPage) {
    const redirectParam = request.nextUrl.searchParams.get("redirect");

    if (redirectParam) {
      return NextResponse.redirect(new URL(redirectParam, request.url));
    }

    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/checkout/:path*",
    "/(wishlist|orders|profile)/:path*",
    "/login/:path*",
    "/register/:path*",
  ],
};