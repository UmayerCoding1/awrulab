import { NextRequest, NextResponse } from "next/server";

const publicRoutes = [
    '/',
    '/login',
    '/about',
    '/projects',
    '/services',
    '/templates',
    '/contact'
];

const adminRoutes = [
    '/dashboard'
];

const clientRoutes = [
    '/u/dashboard'
];

const authRoutes = [
    '/login'
];

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const accessToken = request.cookies.get('accessToken')?.value;
    const role = request.cookies.get('role')?.value;

    const isAdminRoute = adminRoutes.some(
        (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    const isUserRoute = clientRoutes.some(
        (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    const isAuthRoute = authRoutes.includes(pathname);

    if ((isAdminRoute || isUserRoute) && !accessToken) {
        const loginUrl = new URL("/login", request.url);

        loginUrl.searchParams.set("callbackUrl", pathname);

        return NextResponse.redirect(loginUrl);
    }

    // Admin route protection
    if (isAdminRoute && role !== "ADMIN") {
        return NextResponse.redirect(new URL("/u/dashboard", request.url));
    }

    // User route protection
    if (isUserRoute && role !== "CLIENT") {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    if (isAuthRoute && accessToken) {
        if (role === "ADMIN") {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }

        if (role === "CLIENT") {
            return NextResponse.redirect(new URL("/u/dashboard", request.url));
        }
    }

    return NextResponse.next();

}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/u/dashboard/:path*",
        "/login",
    ],
};  