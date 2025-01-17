import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
	const authToken = req.cookies.get("token")?.value;

    const publicPaths = ["/login", "/signup"];

	if (!authToken && !publicPaths.includes(req.nextUrl.pathname)) {
		return NextResponse.redirect(new URL("/login", req.url));
	}

	if (authToken && publicPaths.includes(req.nextUrl.pathname)) {
		return NextResponse.redirect(new URL("/dashboard", req.url));
	}
	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
