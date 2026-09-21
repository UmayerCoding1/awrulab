
import React from 'react'
import Link from 'next/link'
import {
    FolderKanban,
    Users,
    CreditCard,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    TrendingUp
} from 'lucide-react'
export default function AwrulabOverview() {
    const stats = [
        {
            title: "Total Projects",
            value: "24",
            change: "+12%",
            icon: FolderKanban,
        },
        {
            title: "Active Leads",
            value: "148",
            change: "+28%",
            icon: Users,
        },
        {
            title: "Revenue",
            value: "$42,850",
            change: "+18%",
            icon: CreditCard,
        },
        {
            title: "Conversion Rate",
            value: "4.8%",
            change: "+2.4%",
            icon: TrendingUp,
        },
    ]

    const recentProjects = [
        {
            name: "AwruLab SaaS Platform",
            client: "Acme Corp",
            status: "In Progress",
            budget: "$12,000",
        },
        {
            name: "AI Customer Support Agent",
            client: "Starlight Digital",
            status: "Completed",
            budget: "$6,500",
        },
        {
            name: "E-Commerce Automation",
            client: "Nova Retail",
            status: "Under Review",
            budget: "$8,200",
        },
    ]
    return (
        <div className="flex-1 p-6 md:p-8 space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    Dashboard Overview
                </h1>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Welcome to AwruLab management and project analytics.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon
                    return (
                        <div
                            key={idx}
                            className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs space-y-3"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                                    {stat.title}
                                </span>
                                <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                                    <Icon size={16} />
                                </div>
                            </div>
                            <div className="flex items-baseline justify-between">
                                <span className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                                    {stat.value}
                                </span>
                                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center">
                                    {stat.change}
                                    <ArrowUpRight size={14} />
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-neutral-200 dark:border-neutral-800">
                    <div>
                        <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
                            Recent Projects
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                            Status and deliverables for current engagements
                        </p>
                    </div>
                    <Link
                        href="/dashboard/projects"
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                    >
                        View all
                    </Link>
                </div>

                <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {recentProjects.map((project, idx) => (
                        <div
                            key={idx}
                            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:px-5 gap-3 hover:bg-neutral-50/70 dark:hover:bg-neutral-800/40 transition-colors"
                        >
                            <div className="space-y-0.5">
                                <p className="text-sm font-medium text-neutral-900 dark:text-white">
                                    {project.name}
                                </p>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                    {project.client}
                                </p>
                            </div>
                            <div className="flex items-center justify-between sm:justify-end gap-4">
                                <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
                                    {project.budget}
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                                    {project.status === "Completed" ? (
                                        <CheckCircle2 size={12} className="text-emerald-500" />
                                    ) : (
                                        <Clock size={12} className="text-amber-500" />
                                    )}
                                    {project.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
