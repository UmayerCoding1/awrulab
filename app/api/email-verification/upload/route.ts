import { NextRequest, NextResponse } from "next/server";

interface EmailRow {
    name: string
    email: string
    company: string
    status: string
}

export async function POST(req: NextRequest) {
    try {
        const body: EmailRow = await req.json()

        if (!body.email) {
            return NextResponse.json({ message: "Email is required" }, { status: 400 })
        }

        const googleAppsScriptUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL

        if (!googleAppsScriptUrl) {
            return NextResponse.json({ message: "Google Sheets integration not configured" }, { status: 500 })
        }

        const response = await fetch(googleAppsScriptUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        })

        if (!response.ok) {
            return NextResponse.json({ message: "Failed to save to Google Sheets" }, { status: 500 })
        }

        return NextResponse.json({ message: "Success" }, { status: 200 })
    } catch {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 })
    }
}
