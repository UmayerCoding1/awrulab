import React from 'react'
import { CreditCard, ArrowUpRight } from 'lucide-react'
import { totalRevenueData, TotalRevenueData } from '@/lib/awrulab-moke-data'

export function RevenueCard({ data = totalRevenueData }: { data?: TotalRevenueData }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                        <CreditCard size={18} />
                    </div>
                    <div>
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                            Total Revenue
                        </h2>
                        <p className="text-xs text-neutral-400 dark:text-neutral-500">
                            {data.period}
                        </p>
                    </div>
                </div>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ArrowUpRight size={12} />
                    {data.change}
                </span>
            </div>

            <div>
                <span className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50">
                    {data.amount}
                </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
                {data.breakdown.map((item) => (
                    <div
                        key={item.label}
                        className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/50 flex flex-col gap-1.5"
                    >
                        <div className="flex items-center justify-between gap-1">
                            <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                                {item.label}
                            </span>
                            <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                                {item.percentage}%
                            </span>
                        </div>
                        <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                            {item.amount}
                        </span>
                        <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden mt-0.5">
                            <div
                                className="h-full bg-neutral-900 dark:bg-neutral-100 rounded-full"
                                style={{ width: `${item.percentage}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
