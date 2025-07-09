import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { ACCESS_TOKEN_KEYWORD, USERTYPE_TOKEN_KEYWORD, REFRESH_TOKEN_KEYWORD } from "./lib/constant";

// Define user types enum
export enum USERTYPE {
  OWNER = "owner",
  TEACHER = "teacher",
  STUDENT = "student",
  PARENT = "parent",
}

// Define route configurations
const PUBLIC_PATHS = [
  "/admin/login",
  "/admin/sign-up",
  "/admin/forgot-password",
  "/admin/reset-password",
  "/admin/reset-success",
  "/admin/forgot-password-otp",
  "/teacher/sign-in",
  "/teacher/forgot-password",
  "/teacher/verify-otp",
  "/teacher/reset-password",
  "/student/sign-in",
  "/student/verify-otp",
  "/student/forgot-password",
  "/student/reset-success",
  "/student/create-password",
  "/student/reset-password",
  // "/parent/sign-in",
  // "/parent/forgot-password",
  // "/parent/verify-otp",
  // "/parent/reset-password",
  // "/parent/change-password",
  "/",
];

const USER_TYPE_ROUTES: Record<string, string[]> = {
  [USERTYPE.OWNER]: ["/admin"],
  [USERTYPE.TEACHER]: ["/teacher"],
  [USERTYPE.STUDENT]: ["/student"],
  [USERTYPE.PARENT]: ["/parent"],
};

const LOGIN_ROUTES: Record<string, string> = {
  "/admin": "/admin/login",
  "/teacher": "/teacher/sign-in",
  "/student": "/student/sign-in",
  "/parent": "/parent/sign-in",
};

const DASHBOARD_ROUTES: Record<string, string> = {
  [USERTYPE.OWNER]: "/admin/dashboard",
  [USERTYPE.TEACHER]: "/teacher/dashboard",
  [USERTYPE.STUDENT]: "/student/dashboard",
  [USERTYPE.PARENT]: "/parent/dashboard",
};

export function middleware(req: NextRequest) {
  const authToken = req.cookies.get(ACCESS_TOKEN_KEYWORD)?.value;
  const refreshToken = req.cookies.get(REFRESH_TOKEN_KEYWORD)?.value;
  const userType = req.cookies.get(USERTYPE_TOKEN_KEYWORD)?.value as USERTYPE;
  const currentPath = req.nextUrl.pathname;

  // Check if current path is public
  const isPublicPath = PUBLIC_PATHS.includes(currentPath);

  // User is considered authenticated if they have either access token OR refresh token
  // This allows Apollo Client's refresh logic to handle expired access tokens
  const isAuthenticated = !!(authToken || refreshToken);

  // Handle authenticated users trying to access public pages
  if (isAuthenticated && isPublicPath) {
    const dashboardRoute = DASHBOARD_ROUTES[userType];

    if (currentPath.includes("/student/create-password") || currentPath.includes("/student/sign-in")) {
      return NextResponse.next();
    }
    if (dashboardRoute) {
      return NextResponse.redirect(new URL(dashboardRoute, req.url));
    }
  }

  // If path is public and user is not authenticated, allow access
  if (isPublicPath) {
    return NextResponse.next();
  }

  // If user is not authenticated (no access token AND no refresh token), redirect to appropriate login
  if (!isAuthenticated) {
    // Find the appropriate login route based on the path prefix
    for (const [routePrefix, loginPath] of Object.entries(LOGIN_ROUTES)) {
      if (currentPath.startsWith(routePrefix)) {
        return NextResponse.redirect(new URL(loginPath, req.url));
      }
    }

    // Use userType to determine the login route if no specific route matches
    const loginRoute = LOGIN_ROUTES[`/${userType}`];
    if (loginRoute) {
      return NextResponse.redirect(new URL(loginRoute, req.url));
    }

    // Default to main login if no specific route matches
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Check if user has access to the current path
  const allowedRoutes = USER_TYPE_ROUTES[userType];
  if (allowedRoutes?.some((route) => currentPath.startsWith(route))) {
    return NextResponse.next();
  }

  // If user doesn't have access to this path, redirect to their dashboard
  const dashboardRoute = DASHBOARD_ROUTES[userType];
  if (dashboardRoute) {
    return NextResponse.redirect(new URL(dashboardRoute, req.url));
  }

  return NextResponse.redirect(new URL("/admin/login", req.url));
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|icons|favicon.ico|.*\\.svg$).*)"],
};
