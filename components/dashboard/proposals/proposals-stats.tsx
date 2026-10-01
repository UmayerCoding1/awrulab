'use client'

import React from 'react'
import { FileText, Send, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Lead } from '@/lib/lead-mock-data'

interface ProposalsStatsProps {
    proposals: Lead[]
}

export function ProposalsStats({ proposals }: ProposalsStatsProps) {
    const total = proposals.length
    const highPriority = proposals.filter((p) => p.priority === 'HIGH').length
    const withFollowUp = proposals.filter((p) => p.nextFollowUpAt).length
    const favoriteCount = proposals.filter((p) => p.isFavorite).length
    const totalBudget = proposals.reduce((sum, p) => {
        if (p.currency === 'USD') return sum + p.budget
        return sum + p.budget / 110
    }, 0)

    const stats = [
        {
            title: 'Total Proposals',
            value: total,
            icon: FileText,
        },
        {
            title: 'High Priority',
            value: highPriority,
            icon: Send,
        },
        {
            title: 'With Follow-up',
            value: withFollowUp,
            icon: Clock,
        },
        {
            title: 'Starred',
            value: favoriteCount,
            icon: CheckCircle,
        },
        {
            title: 'Est. Value (USD)',
            value: `$${new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(totalBudget)}`,
            icon: XCircle,
        },
    ]

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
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
                    </div>
                )
            })}
        </div>
    )
}
