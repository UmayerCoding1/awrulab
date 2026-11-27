'use client'

import React from 'react'
import { Folder, CheckCircle, Clock, CircleDashed, ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface StatTrend {
    value: string
    direction: 'up' | 'down'
}

interface StatItem {
    title: string
    value: number
    icon: React.ComponentType<{ size?: number }>
    trend?: StatTrend
    note?: string
}

const stats: StatItem[] = [
    {
        title: 'Total Projects',
        value: 24,
        icon: Folder,
        trend: { value: '12.5%', direction: 'up' },
    },
    {
        title: 'Completed Projects',
        value: 8,
        icon: CheckCircle,
        note: '33% completion rate',
    },
    {
        title: 'In Progress',
        value: 10,
        icon: Clock,
        trend: { value: '8.3%', direction: 'up' },
    },
    {
        title: 'Pending Projects',
        value: 6,
        icon: CircleDashed,
        note: '6 waiting to start',
    },
]

export function ProjectStats() {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
                const Icon = stat.icon
                return (
                    <div
                        key={stat.title}
                        className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs space-y-3"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                                {stat.title}
                            </span>
                            <div className="p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
                                <Icon size={14} />
                            </div>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            {stat.value}
                        </span>
                        <div className="flex items-center gap-2">
                            {stat.trend && (
                                <span
                                    className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                                        stat.trend.direction === 'up'
                                            ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40'
                                            : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200/60 dark:border-red-800/40'
                                    }`}
                                >
                                    {stat.trend.direction === 'up' ? (
                                        <ArrowUpRight size={12} />
                                    ) : (
                                        <ArrowDownRight size={12} />
                                    )}
                                    {stat.trend.value}
                                </span>
                            )}
                            {stat.note && (
                                <span className="text-xs text-neutral-400 dark:text-neutral-500">
                                    {stat.note}
                                </span>
                            )}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}