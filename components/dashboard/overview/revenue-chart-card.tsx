import React from 'react'
import { totalRevenueData, TotalRevenueData } from '@/lib/awrulab-moke-data'

export function RevenueChartCard({ data = totalRevenueData }: { data?: TotalRevenueData }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        Revenue Overview
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Monthly performance breakdown
                    </p>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                    H1 2026
                </span>
            </div>

            <div className="h-36 flex items-end justify-between gap-3 pt-4 px-1">
                {data.monthlyData.map((d) => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                        <div className="relative w-full flex justify-center items-end h-full">
                            <div
                                className="w-full max-w-[32px] rounded-t-md bg-neutral-900 dark:bg-neutral-100 transition-all group-hover:opacity-80"
                                style={{ height: `${d.heightPercentage}%` }}
                            />
                        </div>
                        <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                            {d.month}
                        </span>
                    </div>
                ))}
            </div>

            <div className="pt-4 mt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>Peak: $48.2K (Jun)</span>
                <span className="font-medium text-neutral-800 dark:text-neutral-200">Avg: $36.2K/mo</span>
            </div>
        </div>
    )
}
