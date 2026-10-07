import React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { DashboardNavbar } from "@/components/dashboard/dashboard-navbar"
import { DashboardProvider } from "@/components/dashboard/dashboard-context"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <DashboardProvider>
            <div className="flex min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-body">
                <Sidebar />
                <div className="flex-1 min-w-0 flex flex-col ">
                    <DashboardNavbar />
                    <main className="flex-1 min-w-0 flex flex-col">
                        {children}
                    </main>
                </div>
            </div>
        </DashboardProvider>
    )
}
