'use client'

import React, { useState } from 'react'
import {
    CreditCard,
    ArrowUpRight,
    Target,
    LayoutTemplate,
    FolderKanban,
    Sparkles
} from 'lucide-react'
import { totalRevenueData, TotalRevenueData } from '@/lib/awrulab-moke-data'
import { cn } from '@/lib/utils'

export function RevenueCard({ data = totalRevenueData }: { data?: TotalRevenueData }) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

    const monthlyGoal = 50000
    const rawAmount = 48250
    const goalPercentage = Math.min(Math.round((rawAmount / monthlyGoal) * 100), 100)

    const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
        Template: LayoutTemplate,
        Project: FolderKanban,
        Others: Sparkles,
    }

    return (
        <div className="relative overflow-hidden border border-primary/20 dark:border-neutral-800 rounded-xl p-5 bg-gradient-to-br from-primary via-primary/95 to-primary/85 dark:from-neutral-900 dark:via-neutral-900 dark:to-primary/10 text-white dark:text-neutral-100 flex flex-col justify-between gap-5 shadow-sm dark:shadow-xs h-full">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 dark:bg-primary/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-col gap-4 relative z-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-lg bg-white/15 dark:bg-neutral-800/80 backdrop-blur-md text-white dark:text-neutral-300 border border-white/20 dark:border-neutral-700/60 shadow-2xs">
                            <CreditCard size={18} />
                        </div>
                        <div>
                            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/90 dark:text-neutral-400">
                                Total Revenue
                            </h2>
                            <p className="text-xs text-white/70 dark:text-neutral-500">
                                {data.period}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-white dark:text-emerald-400 bg-white/20 dark:bg-emerald-950/40 border border-white/30 dark:border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1 backdrop-blur-xs">
                            <ArrowUpRight size={12} />
                            {data.change}
                        </span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pt-1">
                    <div>
                        <span className="text-3xl sm:text-4xl font-black tracking-tight text-white dark:text-neutral-50">
                            {data.amount}
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-white/80 dark:text-neutral-400">
                        <Target size={13} className="text-white/90 dark:text-primary" />
                        <span>Goal: $50K ({goalPercentage}%)</span>
                    </div>
                </div>

                <div className="w-full space-y-1">
                    <div className="w-full h-1.5 bg-white/20 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-white dark:bg-primary rounded-full transition-all duration-500"
                            style={{ width: `${goalPercentage}%` }}
                        />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-white/70 dark:text-neutral-500 pt-0.5">
                        <span>Projected: $52,400</span>
                        <span>$1,750 to target</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-1 relative z-10">
                {data.breakdown.map((item) => {
                    const IconComponent = categoryIcons[item.label] || Sparkles
                    const isSelected = selectedCategory === item.label

                    return (
                        <div
                            key={item.label}
                            onClick={() => setSelectedCategory(isSelected ? null : item.label)}
                            className={cn(
                                'p-3 rounded-lg backdrop-blur-md transition-all duration-200 cursor-pointer flex flex-col gap-1.5 border group',
                                isSelected
                                    ? 'bg-white/30 dark:bg-neutral-800 border-white/60 dark:border-primary shadow-sm -translate-y-0.5'
                                    : 'bg-white/15 dark:bg-neutral-800/80 hover:bg-white/20 dark:hover:bg-neutral-800 border-white/20 dark:border-neutral-700/60'
                            )}
                        >
                            <div className="flex items-center justify-between gap-1">
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <IconComponent size={12} className="text-white/80 dark:text-neutral-400 shrink-0" />
                                    <span className="text-xs text-white/90 dark:text-neutral-300 font-medium truncate">
                                        {item.label}
                                    </span>
                                </div>
                                <span className="text-xs font-bold text-white dark:text-neutral-200">
                                    {item.percentage}%
                                </span>
                            </div>

                            <span className="text-xs font-black text-white dark:text-neutral-100">
                                {item.amount}
                            </span>

                            <div className="w-full h-1 bg-white/20 dark:bg-neutral-700 rounded-full overflow-hidden mt-0.5">
                                <div
                                    className="h-full bg-white dark:bg-primary rounded-full transition-all duration-300"
                                    style={{ width: `${item.percentage}%` }}
                                />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
