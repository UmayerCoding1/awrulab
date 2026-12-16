import React from "react"

import { DashboardProvider } from "@/components/dashboard/dashboard-context"
import UserDashboardNavbar from "@/components/user-dashboard/user-dashboard-navbar"
import { UserDashboardSidebar } from "@/components/user-dashboard/user-dashboard-sidebar"

export default function UserDashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <DashboardProvider>
            <div className="flex min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-body">

                <UserDashboardSidebar />
                <div className="flex-1 min-w-0 flex flex-col ">
                    <UserDashboardNavbar />
                    <main className="flex-1 min-w-0 flex flex-col">
                        {children}
                    </main>
                </div>
            </div>
        </DashboardProvider>
    )
}
