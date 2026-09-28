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
        console.log(data.data.redirectUrl)

        if (!data.data.redirectUrl) {
            return NextResponse.redirect(
                new URL("/login", req.url)
            );
        }


        return NextResponse.redirect(data.data.redirectUrl);
    } catch (error) {
        console.log(error);
        return NextResponse.redirect(
            new URL("/login", req.url)
        );
    }
}