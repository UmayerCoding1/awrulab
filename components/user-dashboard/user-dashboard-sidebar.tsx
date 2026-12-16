'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
    LayoutDashboard,
    Inbox,
    CalendarCheck,
    Folder,
    FileText,
    UserRound,
    Settings,
    LogOut,
    ArrowLeft,
    ArrowRight,
    PanelLeftClose,
    PanelLeftOpen,
    X,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/auth.store"
import { authApis } from "@/api/auth.api"

export const UserDashboardSidebar = () => {
    const pathname = usePathname()
    const router = useRouter()
    const { isSidebarOpen: isOpen, setIsSidebarOpen: setIsOpen, isMobileOpen, setIsMobileOpen } = useDashboard()
    const { clearAuth } = useAuthStore()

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

    const routes = [
        { title: 'Overview', href: '/u/dashboard', icon: LayoutDashboard },
        { title: 'Inbox', href: '/u/dashboard/inbox', icon: Inbox },
        { title: 'My Booking', href: '/u/dashboard/my-booking', icon: CalendarCheck },
        { title: 'My Projects', href: '/u/dashboard/my-projects', icon: Folder },
        { title: 'Proposals', href: '/u/dashboard/proposals', icon: FileText },
        { title: 'Profile', href: '/u/dashboard/profile', icon: UserRound },
        { title: 'Setting', href: '/u/dashboard/settings', icon: Settings },
    ]

    const isRouteActive = (routeHref: string) => {
        if (routeHref === '/u/dashboard') {
            return pathname === '/u/dashboard'
        }
        return pathname?.startsWith(routeHref)
    }

    const handleLogout = async () => {
        try {
            await authApis.logout()
        } catch {
            // ignore logout errors, still clear local auth
        }
        clearAuth()
        router.push('/')
    }

    return (
        <>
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

                        <nav className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-hide">
                            {routes.map((route) => {
                                const active = isRouteActive(route.href)
                                const Icon = route.icon
                                return (
                                    <Link
                                        key={route.href}
                                        href={route.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                            "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800",
                                            active && "bg-neutral-900/5 dark:bg-neutral-100/5"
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

                            <Button
                                onClick={handleLogout}
                                variant="destructive"
                                size="sm"
                                className="w-full text-xs"
                            >
                                <LogOut size={14} className="mr-2 shrink-0" />
                                Log out
                            </Button>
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

                <nav className="flex-1 overflow-y-auto p-2.5 space-y-3 scrollbar-hide">
                    {routes.map((route) => {
                        const active = isRouteActive(route.href)
                        const Icon = route.icon
                        return (
                            <Link
                                key={route.href}
                                href={route.href}
                                title={!isOpen ? route.title : undefined}
                                className={cn(
                                    "flex items-center gap-1.5 rounded-lg text-sm font-medium transition-all group relative",
                                    isOpen ? "px-3 py-2" : "p-2.5 justify-center",
                                    active ? "bg-neutral-900/5 dark:bg-neutral-100/10 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800" : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800 '
                                )}
                            >
                                <Icon size={13} className={cn("shrink-0 text-neutral-500 dark:text-neutral-400", active ? ' text-black dark:text-white' : 'fill-none')} />
                                {isOpen && <span className={cn("truncate text-neutral-700 dark:text-neutral-400 text-[9px] font-medium")}>{route.title}</span>}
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

                    <Button
                        onClick={handleLogout}
                        variant="destructive"
                        size="sm"
                        className={cn(
                            "w-full text-xs",
                            isOpen ? "px-3 py-2" : "p-2 justify-center"
                        )}
                    >
                        <LogOut size={13} className={cn("shrink-0", !isOpen ? "mr-0" : "mr-2")} />
                        {isOpen && <span className="truncate text-[9px]">Log out</span>}
                    </Button>

                    <div className={cn(isOpen ? "px-3 pt-2" : "p-2 justify-center")}>
                        <Link
                            href="/services"
                            className={cn(
                                "flex items-center gap-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 hover:bg-primary/90 transition-colors",
                                !isOpen ? "justify-center" : "justify-between w-full"
                            )}
                        >
                            <span className={cn(isOpen ? "truncate" : "hidden")}>Explore in our service</span>
                            <span className={cn(isOpen ? "hidden" : "inline")}>Service</span>
                            <ArrowRight size={12} className="shrink-0" />
                        </Link>
                    </div>
                </div>
            </aside >
        </>
    )
}
