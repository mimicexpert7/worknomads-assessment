import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const isProtected =
        pathname.startsWith("/books") || pathname.startsWith("/admin");
    if (!isProtected) return NextResponse.next();

    const hasSession =
        req.cookies.get("next-auth.session-token") ||
        req.cookies.get("__Secure-next-auth.session-token");
    if (!hasSession) {
        const url = req.nextUrl.clone();
        url.pathname = "/login";
        return NextResponse.redirect(url);
    }
    return NextResponse.next();
}

export const config = { matcher: ["/books/:path*", "/admin/:path*"] };
