'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    Menu,
    ChevronDown,
    Check,
    Search,
    Bell,
    Plus,
    ChevronRight,
    Command,
} from 'lucide-react'
import ThemeToggle from '@/components/theme-toggle'
import { cn } from '@/lib/utils'
import { useDashboard, WorkspaceType } from '@/components/dashboard/dashboard-context'
import { Logo } from '../logo'
import { Workspace } from '../Workspace'

export const DashboardNavbar = () => {
    const { toggleMobileSidebar, workspace, setWorkspace } = useDashboard()
    const pathname = usePathname()

    const getPageTitle = () => {
        if (!pathname || pathname === '/dashboard') return 'Overview'
        const parts = pathname.split('/').filter(Boolean)
        const last = parts[parts.length - 1]
        return last.charAt(0).toUpperCase() + last.slice(1)
    }

    return (
        <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md px-4 md:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={toggleMobileSidebar}
                    aria-label="Open sidebar"
                    className="p-2 -ml-1 md:hidden rounded-lg text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                    <Menu size={20} />
                </button>

                <Workspace />

                <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-400 dark:text-neutral-500 pl-1">
                    <ChevronRight size={14} />
                    <Link
                        href="/dashboard"
                        className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
                    >
                        Dashboard
                    </Link>
                    <ChevronRight size={14} />
                    <span className="font-medium text-neutral-900 dark:text-white">
                        {getPageTitle()}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative hidden md:flex items-center">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/40 text-neutral-400 dark:text-neutral-500 text-xs w-44 lg:w-56">
                        <Search size={14} />
                        <span className="text-xs">Search...</span>
                        <div className="ml-auto flex items-center gap-0.5 text-[10px] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-1 py-0.5 rounded">
                            <Command size={10} />
                            <span>K</span>
                        </div>
                    </div>
                </div>

                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative p-2 rounded-lg text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                    <Bell size={18} />
                    <span className="absolute top-2 right-2 size-2 rounded-full bg-blue-600 ring-2 ring-white dark:ring-neutral-900" />
                </button>

                <div className="size-8 flex items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800">
                    <ThemeToggle />
                </div>

                <div className="size-8 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-semibold text-xs shadow-xs">
                    U
                </div>
            </div>
        </header>
    )
}
