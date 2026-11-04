import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const token = req.nextUrl.searchParams.get("token");
        const email = req.nextUrl.searchParams.get("email");

        if (!token || !email) {
            return NextResponse.redirect(
                new URL("/login", req.url)
            );
        }

        const response = await fetch(
            `${process.env.BACKEND_URL}/auth/verify-magic-link`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    token,
                    email,
                }),
            }
        );

        if (!response.ok) {
            return NextResponse.redirect(
                new URL("/login", req.url)
            );
        }
        const data = await response.json();

        const accessToken = data.data.accessToken;
        const refreshToken = data.data.refreshToken;
        const redirectUrl = data.data.redirectUrl;
        const role = data.data.result.role;

        if (!accessToken || !redirectUrl) {
            return NextResponse.redirect(
                new URL("/login", req.url)
            );
        }

        const nextResponse = NextResponse.redirect(
            new URL(redirectUrl, req.url)
        );

        nextResponse.cookies.set("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 10,
            path: "/",
        });

        nextResponse.cookies.set("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
        });
        nextResponse.cookies.set("role", role, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
        });

        return nextResponse;
    } catch (error) {
        console.log(error);
        return NextResponse.redirect(
            new URL("/login", req.url)
        );
    }
}