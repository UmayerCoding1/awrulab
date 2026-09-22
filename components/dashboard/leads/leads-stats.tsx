'use client'

import React from 'react'
import { Users, Sparkles, FileText, Trophy, Star } from 'lucide-react'
import { Lead } from '@/lib/lead-mock-data'

interface LeadsStatsProps {
    leads: Lead[]
}

export function LeadsStats({ leads }: LeadsStatsProps) {
    const totalLeads = leads.length
    const newLeads = leads.filter((l) => l.status === 'NEW').length
    const qualifiedLeads = leads.filter((l) => l.status === 'QUALIFIED').length
    const proposals = leads.filter((l) => l.status === 'PROPOSAL_SENT').length
    const wonLeads = leads.filter((l) => l.status === 'WON').length

    const stats = [
        {
            title: 'Total Leads',
            value: totalLeads,
            icon: Users,
        },
        {
            title: 'New Leads',
            value: newLeads,
            icon: Sparkles,
        },
        {
            title: 'Qualified',
            value: qualifiedLeads,
            icon: Star,
        },
        {
            title: 'Proposals',
            value: proposals,
            icon: FileText,
        },
        {
            title: 'Won',
            value: wonLeads,
            icon: Trophy,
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
