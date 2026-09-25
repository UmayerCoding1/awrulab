import React from 'react'
import Link from 'next/link'
import { FolderKanban, Users, FileText, Briefcase, ArrowUpRight } from 'lucide-react'
import { topMetricCards } from '@/lib/awrulab-moke-data'

interface MetricItemProps {
    title: string
    value: string
    change: string
    subtitle: string
    badge?: string
    icon: React.ComponentType<{ size?: number; className?: string }>
    href: string
}

function MetricItem({
    title,
    value,
    change,
    subtitle,
    badge,
    icon: Icon,
    href
}: MetricItemProps) {
    return (
        <Link
            href={href}
            className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 flex flex-col justify-between gap-4 shadow-xs hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-200 group h-full"
        >
            <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors">
                            <Icon size={18} />
                        </div>
                        <div>
                            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                                {title}
                            </h2>
                            <p className="text-xs text-neutral-400 dark:text-neutral-500">
                                {subtitle}
                            </p>
                        </div>
                    </div>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <ArrowUpRight size={12} />
                        {change}
                    </span>
                </div>

                <div>
                    <span className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50">
                        {value}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                <span className="text-xs text-neutral-400 dark:text-neutral-500">
                    Track performance
                </span>
                {badge && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200/60 dark:border-neutral-700/60 group-hover:border-neutral-300 dark:group-hover:border-neutral-600 transition-colors">
                        {badge}
                    </span>
                )}
            </div>
        </Link>
    )
}

export function MetricCards() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            <MetricItem
                title={topMetricCards.totalProject.title}
                value={topMetricCards.totalProject.value}
                change={topMetricCards.totalProject.change}
                subtitle={topMetricCards.totalProject.subtitle}
                badge={topMetricCards.totalProject.badgeText}
                icon={FolderKanban}
                href="/dashboard/projects"
            />
            <MetricItem
                title={topMetricCards.newLeads.title}
                value={topMetricCards.newLeads.value}
                change={topMetricCards.newLeads.change}
                subtitle={topMetricCards.newLeads.subtitle}
                badge={topMetricCards.newLeads.badgeText}
                icon={Users}
                href="/dashboard/leads"
            />
            <MetricItem
                title={topMetricCards.proposals.title}
                value={topMetricCards.proposals.value}
                change={topMetricCards.proposals.change}
                subtitle={topMetricCards.proposals.subtitle}
                badge={topMetricCards.proposals.badgeText}
                icon={FileText}
                href="/dashboard/proposals"
            />
            <MetricItem
                title={topMetricCards.totalClient.title}
                value={topMetricCards.totalClient.value}
                change={topMetricCards.totalClient.change}
                subtitle={topMetricCards.totalClient.subtitle}
                badge={topMetricCards.totalClient.badgeText}
                icon={Briefcase}
                href="/dashboard/clients"
            />
        </div>
    )
}
