import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const authToken = req.cookies.get("token")?.value;

  const publicPaths = [
    "/login",
    "/sign-up",
    "/admin/sign-up",
    "/admin/login",
    "/admin/forgot-password",
    "/admin/reset-password",
    "/admin/reset-success",
    "/admin/forgot-password-otp",
    "/admin/dashboard",
    "/admin/academic/admissions",
    "/admin/academic/settings",
    "/admin/user-management/staff",
    "/admin/school-setup",
    "/admin/communication/announcements",
    "/admin/communication/events",
    "/teacher/sign-in",
    "/teacher/forgot-password",
    "/teacher/reset-password",
  ];

  if (!authToken && !publicPaths.includes(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  if (authToken && publicPaths.includes(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg)).*)"],
};
