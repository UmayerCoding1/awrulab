'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    FolderKanban,
    Users,
    UserRound,
    BriefcaseBusiness,
    LayoutTemplate,
    MessageSquare,
    ListTodo,
    BarChart3,
    Settings,
    CreditCard,
    FileText,
    PanelLeftClose,
    PanelLeftOpen,
    Menu,
    X,
    ArrowLeft,
    Folder,
} from "lucide-react"
import { Logo } from "@/components/logo"
import ThemeToggle from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

export const Sidebar = () => {
    const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(true)
    const [isMobileOpen, setIsMobileOpen] = useState(false)

    useEffect(() => {
        if (isMobileOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
    }, [isMobileOpen])

    useEffect(() => {
        setIsMobileOpen(false)
    }, [pathname])

    const adminRoutes = [
        {
            title: "Overview",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            title: "Projects",
            href: "/dashboard/projects",
            icon: Folder,
        },
        {
            title: "Leads",
            href: "/dashboard/leads",
            icon: Users,
        },
        {
            title: "Clients",
            href: "/dashboard/clients",
            icon: UserRound,
        },
        {
            title: "Proposals",
            href: "/dashboard/proposals",
            icon: FileText,
        },
        {
            title: "Services",
            href: "/dashboard/services",
            icon: BriefcaseBusiness,
        },
        {
            title: "Templates",
            href: "/dashboard/templates",
            icon: LayoutTemplate,
        },
        {
            title: "Messages",
            href: "/dashboard/messages",
            icon: MessageSquare,
        },
        {
            title: "Tasks",
            href: "/dashboard/tasks",
            icon: ListTodo,
        },
        {
            title: "Analytics",
            href: "/dashboard/analytics",
            icon: BarChart3,
        },
        {
            title: "Payments",
            href: "/dashboard/payments",
            icon: CreditCard,
        },
        {
            title: "Settings",
            href: "/dashboard/settings",
            icon: Settings,
        },
    ]

    const isRouteActive = (routeHref: string) => {
        if (routeHref === '/dashboard') {
            return pathname === '/dashboard'
        }
        return pathname?.startsWith(routeHref)
    }

    return (
        <>
            <div className="md:hidden sticky top-0 z-40 flex items-center justify-between h-16 px-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => setIsMobileOpen(true)}
                        aria-label="Open sidebar"
                        className="p-2 rounded-lg text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <Menu size={20} />
                    </button>
                    <Logo type="icon" />
                    <span className="font-semibold text-sm tracking-tight text-neutral-900 dark:text-white">
                        Dashboard
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="size-8 flex items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800">
                        <ThemeToggle />
                    </div>
                </div>
            </div>

            {isMobileOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
                        onClick={() => setIsMobileOpen(false)}
                    />
                    <aside className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col shadow-2xl">
                        <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-200 dark:border-neutral-800">
                            <Logo type="text" />
                            <button
                                type="button"
                                onClick={() => setIsMobileOpen(false)}
                                aria-label="Close sidebar"
                                className="p-2 rounded-lg text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                            {adminRoutes.map((route) => {
                                const active = isRouteActive(route.href)
                                const Icon = route.icon
                                return (
                                    <Link
                                        key={route.href}
                                        href={route.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                            "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800"
                                        )}
                                    >
                                        <Icon size={18} className="shrink-0" />
                                        <span className="truncate">{route.title}</span>
                                    </Link>
                                )
                            })}
                        </nav>

                        <div className="p-3 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                            <Link
                                href="/"
                                className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800 transition-colors"
                            >
                                <ArrowLeft size={16} />
                                <span>Back to Website</span>
                            </Link>
                        </div>
                    </aside>
                </div>
            )}

            <aside
                className={cn(
                    "hidden md:flex flex-col sticky top-0 h-screen border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-all duration-300 ease-in-out shrink-0 select-none",
                    isOpen ? "w-64" : "w-18"
                )}
            >
                <div
                    className={cn(
                        "flex items-center h-16 border-b border-neutral-200 dark:border-neutral-800 px-3",
                        isOpen ? "justify-between" : "justify-center"
                    )}
                >
                    {isOpen ? (
                        <>
                            <div className="flex items-center pl-1">
                                <Logo type="text" />
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Collapse sidebar"
                                title="Collapse sidebar"
                                className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <PanelLeftClose size={18} />
                            </button>
                        </>
                    ) : (
                        <div className="flex flex-col items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setIsOpen(true)}
                                aria-label="Expand sidebar"
                                title="Expand sidebar"
                                className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <PanelLeftOpen size={18} />
                            </button>
                        </div>
                    )}
                </div>

                <nav className="flex-1 overflow-y-auto p-2.5 space-y-1">
                    {adminRoutes.map((route) => {
                        const active = isRouteActive(route.href)
                        const Icon = route.icon
                        return (
                            <Link
                                key={route.href}
                                href={route.href}
                                title={!isOpen ? route.title : undefined}
                                className={cn(
                                    "flex items-center gap-1.5 rounded-lg text-sm font-medium transition-all group relative",
                                    isOpen ? "px-3 py-2.5" : "p-2.5 justify-center",
                                    "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100",
                                    active && "bg-neutral-900/5 dark:bg-neutral-100/5 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800"
                                )}
                            >
                                <Icon size={13} className={cn("shrink-0", active ? 'fill-neutral-900 dark:fill-white' : 'fill-none')} />
                                {isOpen && <span className={cn("truncate text-sm font-medium")}>{route.title}</span>}
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-2.5 border-t border-neutral-200 dark:border-neutral-800 space-y-1.5">
                    <Link
                        href="/"
                        title={!isOpen ? "Back to Website" : undefined}
                        className={cn(
                            "flex items-center gap-3 rounded-lg text-xs font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800 transition-colors",
                            isOpen ? "px-3 py-2" : "p-2 justify-center"
                        )}
                    >
                        <ArrowLeft size={16} className="shrink-0" />
                        {isOpen && <span className="truncate">Back to Website</span>}
                    </Link>

                    <div
                        className={cn(
                            "flex items-center rounded-lg border border-neutral-200 dark:border-neutral-800",
                            isOpen ? "justify-between px-3 py-2" : "justify-center p-2"
                        )}
                    >
                        {isOpen && (
                            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                                Appearance
                            </span>
                        )}
                        <ThemeToggle />
                    </div>
                </div>
            </aside >
        </>
    )
}
