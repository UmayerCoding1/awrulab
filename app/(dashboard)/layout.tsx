import React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col md:flex-row bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
            <Sidebar />
            <main className="flex-1 min-w-0 flex flex-col">
                {children}
            </main>
        </div>
    )
}
