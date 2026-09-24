import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { leadPipelineData, LeadPipelineStage } from '@/lib/awrulab-moke-data'
import { cn } from '@/lib/utils'

export function LeadsPipelineCard({ pipeline = leadPipelineData }: { pipeline?: LeadPipelineStage[] }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        Leads Pipeline
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Stage distribution & conversion
                    </p>
                </div>
                <Link
                    href="/dashboard/leads"
                    className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors"
                >
                    <span>Funnel</span>
                    <ChevronRight size={13} />
                </Link>
            </div>

            <div className="space-y-2.5 py-1">
                {pipeline.map((p) => (
                    <div key={p.stage} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                {p.stage}
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="text-neutral-500 dark:text-neutral-400 font-medium">
                                    {p.count} leads
                                </span>
                                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                                    {p.value}
                                </span>
                            </div>
                        </div>
                        <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                            <div
                                className={cn("h-full rounded-full", p.color)}
                                style={{ width: `${p.percentage}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-3 mt-1 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>Pipeline Value: $408,000</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">24.5% conversion</span>
            </div>
        </div>
    )
}
