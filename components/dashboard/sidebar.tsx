'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
    LayoutDashboard,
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
    X,
    ArrowLeft,
    Folder,
    ChevronDown,
    ChevronUp,
    Plus,
} from "lucide-react"
import { Logo } from "@/components/logo"
import ThemeToggle from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { useWorkspaceStore } from '@/store/Workspace.store'
import { awruLabRoutes } from '@/lib/route-data'
import { DemoProject, DemoProjectType } from '@/lib/mock-data'
import Image from 'next/image'

export const Sidebar = () => {
    const pathname = usePathname()
    const { isSidebarOpen: isOpen, setIsSidebarOpen: setIsOpen, isMobileOpen, setIsMobileOpen } = useDashboard()
    const { storeCurrentWorkspace } = useWorkspaceStore();
    const router = useRouter();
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




    const careerosRoutes = [
        {
            title: "Overview",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            title: "Job Details",
            href: "/dashboard/job-details",
            icon: LayoutDashboard,
        }
    ];


    const adminRoutes = storeCurrentWorkspace === 'awrulab'
        ? awruLabRoutes.flatMap((group) => group.items)
        : careerosRoutes;

    useEffect(() => {
        const isValidRoute = adminRoutes.some((route) => {
            if (route.href === "/dashboard") {
                return pathname === "/dashboard";
            }

            return (
                pathname === route.href ||
                pathname.startsWith(`${route.href}/`)
            );
        });

        if (!isValidRoute) {
            router.replace("/dashboard");
        }
    }, [storeCurrentWorkspace, pathname, router]);


    const isRouteActive = (routeHref: string) => {
        if (routeHref === '/dashboard') {
            return pathname === '/dashboard'
        }
        return pathname?.startsWith(routeHref)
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
                            {storeCurrentWorkspace === 'awrulab'
                                ? awruLabRoutes.map((group) => (
                                    <div key={group.category}>
                                        <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                            {group.category}
                                        </p>
                                        <div className="space-y-0.5">
                                            {group.items.map((route) => {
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
                                        </div>
                                    </div>
                                ))
                                : careerosRoutes.map((route) => {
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
                                })
                            }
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

                <nav className="flex-1 overflow-y-auto p-2.5 space-y-3 scrollbar-hide">
                    {storeCurrentWorkspace === 'awrulab'
                        ? awruLabRoutes.map((group) => (
                            <div key={group.category} className='border-t border-neutral-200 dark:border-neutral-800 pt-2'>
                                {isOpen && (
                                    <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                        {group.category}
                                    </p>
                                )}
                                <div className="space-y-0.5">
                                    {group.items.map((route) => {
                                        const active = isRouteActive(route.href)
                                        const Icon = route.icon;
                                        const isProjectTab = route.title === 'Projects';
                                        return (
                                            isProjectTab ? (
                                                <ProjectTab key={route.href} route={route} isOpen={isOpen} active={active} />
                                            ) : (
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
                                        )
                                    })}
                                </div>
                            </div>
                        ))
                        : careerosRoutes.map((route) => {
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
                                        "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100",
                                        active && "bg-neutral-900/5 dark:bg-neutral-100/5 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800"
                                    )}
                                >
                                    <Icon size={13} className={cn("shrink-0", active ? 'fill-neutral-900 dark:fill-white' : 'fill-none')} />
                                    {isOpen && <span className={cn("truncate text-sm font-medium")}>{route.title}</span>}
                                </Link>
                            )
                        })
                    }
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


                </div>
            </aside >
        </>
    )
}




const ProjectTab = ({ route, isOpen, active }: { route: any; isOpen: boolean; active: boolean }) => {
    const [showProjectList, setShowProjectList] = useState(true);
    const Icon = route.icon;
    return (
        <div>
            <Link
                key={route.href}
                href={route.href}
                title={!isOpen ? route.title : undefined}
                onClick={() => setShowProjectList(!showProjectList)}
                className={cn(
                    "flex flex-col gap-1.5 rounded-lg text-sm font-medium transition-all group relative",
                    isOpen ? "px-3 py-2" : "p-2.5 justify-center",
                    active ? "bg-neutral-900/5 dark:bg-neutral-100/10 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800" : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800 '
                )}
            >
                <div className='flex items-center justify-between w-full'>
                    <div className="flex items-center gap-2">
                        <Icon size={13} className={cn("shrink-0 text-neutral-500 dark:text-neutral-400", active ? ' text-black dark:text-white' : 'fill-none')} />
                        {isOpen && <span className={cn("truncate text-neutral-700 dark:text-neutral-400 text-[9px] font-medium")}>{route.title}</span>}
                    </div>
                    <Plus onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        alert('Create new project');
                    }} size={13} className="shrink-0 text-neutral-500 dark:text-neutral-400" />
                </div>

            </Link>

            {showProjectList && (
                <div className="ml-2 mt-1 space-y-0.5 animate-in slide-in-from-top-2 fade-in duration-300">
                    {DemoProject.map((project) => (
                        <Link
                            key={project.id}
                            href={`/dashboard/projects/${project.id}`}
                            className={cn(
                                "flex items-center gap-1.5 rounded-lg text-sm font-medium transition-all group relative",
                                "px-3 py-2",
                                "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800"
                            )}
                        >
                            {project.thumbnail.trim() === '' ? <div className='w-7 h-7 bg-neutral-200 rounded-full flex items-center justify-center font-semibold'>{project.name.charAt(0).toUpperCase()}</div> : <div className='w-7 h-7 bg-neutral-200 rounded-full flex items-center justify-center font-semibold'><Image src={project.thumbnail} alt={project.name} width={100} height={100} className="shrink-0 w-full h-full object-cover rounded-full" /></div>}
                            <span className=" text-neutral-700 dark:text-neutral-400 text-[9px] font-semibold">{project.name}</span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

// <Icon size={13} className={cn("shrink-0 text-neutral-500 dark:text-neutral-400", active ? ' text-black dark:text-white' : 'fill-none')} />
//             {isOpen && <span className={cn("truncate text-neutral-700 dark:text-neutral-400 text-[9px] font-medium")}>{route.title}</span>}