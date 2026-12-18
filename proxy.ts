//////////// Proxy Middleware ////////////
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const token = request.cookies.get("token");

  if (pathname === "/dashboard" && !token) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.next();
}
export const config = {
  matcher: ["/dashboard"],
};