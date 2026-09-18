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

export const DashboardNavbar = () => {
    const { toggleMobileSidebar, workspace, setWorkspace } = useDashboard()
    const pathname = usePathname()
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false)
            }
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        document.addEventListener('keydown', handleKeyDown)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    const workspaces: { id: WorkspaceType; name: string; subtitle: string; icon: React.ReactNode }[] = [
        {
            id: 'awrulab',
            name: 'awrulab',
            subtitle: 'Tech Agency & Labs',
            icon: <Logo type='icon' href={null} />,
        },
        {
            id: 'career-os',
            name: 'career-os',
            subtitle: 'AI Career Platform',
            icon: <Logo type='icon' href={null} />,
        },
    ]

    const currentWorkspace = workspaces.find((w) => w.id === workspace) || workspaces[0]

    const getPageTitle = () => {
        if (!pathname || pathname === '/dashboard') return 'Overview'
        const parts = pathname.split('/').filter(Boolean)
        const last = parts[parts.length - 1]
        return last.charAt(0).toUpperCase() + last.slice(1)
    }

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md px-4 md:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={toggleMobileSidebar}
                    aria-label="Open sidebar"
                    className="p-2 -ml-1 md:hidden rounded-lg text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                    <Menu size={20} />
                </button>

                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setIsDropdownOpen((prev) => !prev)}
                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-800/60 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-900 dark:text-white transition-all text-xs font-medium cursor-pointer"
                    >
                        <div className="size-5 rounded-md flex items-center justify-center pointer-events-none">
                            {currentWorkspace.icon}
                        </div>
                        <span className="font-semibold text-xs text-neutral-900 dark:text-white">
                            {currentWorkspace.name}
                        </span>
                        <ChevronDown
                            size={14}
                            className={cn(
                                "text-neutral-500 dark:text-neutral-400 transition-transform duration-200",
                                isDropdownOpen && "rotate-180"
                            )}
                        />
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute left-0 mt-2 w-64 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg p-1.5 z-50 animate-in fade-in-50 zoom-in-95 duration-100">
                            <div className="px-2.5 py-1.5 text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                                Workspace
                            </div>

                            <div className="space-y-1">
                                {workspaces.map((w) => {
                                    const isSelected = w.id === workspace
                                    return (
                                        <button
                                            key={w.id}
                                            type="button"
                                            onClick={() => {
                                                setWorkspace(w.id)
                                                setIsDropdownOpen(false)
                                            }}
                                            className={cn(
                                                "w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors cursor-pointer",
                                                isSelected
                                                    ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-medium"
                                                    : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-white"
                                            )}
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <div className="size-7 rounded-md bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-neutral-800 dark:text-neutral-200 pointer-events-none">
                                                    {w.icon}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold leading-none text-neutral-900 dark:text-white">
                                                        {w.name}
                                                    </p>
                                                    <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-none">
                                                        {w.subtitle}
                                                    </p>
                                                </div>
                                            </div>
                                            {isSelected && (
                                                <Check size={14} className="text-neutral-900 dark:text-white" />
                                            )}
                                        </button>
                                    )
                                })}
                            </div>

                            <div className="mt-1.5 pt-1.5 border-t border-neutral-200 dark:border-neutral-800">
                                <button
                                    type="button"
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
                                >
                                    <Plus size={14} />
                                    <span>Create workspace</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>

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
