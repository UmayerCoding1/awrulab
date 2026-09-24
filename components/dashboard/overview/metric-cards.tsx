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
            className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 bg-white dark:bg-neutral-900 flex flex-col justify-between shadow-xs hover:border-neutral-300 dark:hover:border-neutral-700 transition-all group"
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-900 transition-colors">
                        <Icon size={16} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        {title}
                    </span>
                </div>
                {badge && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800">
                        {badge}
                    </span>
                )}
            </div>

            <div className="my-2">
                <span className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                    {value}
                </span>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-neutral-100 dark:border-neutral-800/80">
                <span className="text-neutral-400 dark:text-neutral-500 truncate">
                    {subtitle}
                </span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                    <ArrowUpRight size={12} />
                    {change}
                </span>
            </div>
        </Link>
    )
}

export function MetricCards() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
