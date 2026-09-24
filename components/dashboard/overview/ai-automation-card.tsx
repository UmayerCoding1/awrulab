import React from 'react'
import Link from 'next/link'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { aiAutomationSnapshotData, AiAutomationSnapshotData } from '@/lib/awrulab-moke-data'
import { cn } from '@/lib/utils'

export function AiAutomationCard({ data = aiAutomationSnapshotData }: { data?: AiAutomationSnapshotData }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                            AI Automation Activity
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Autonomous agents, triggers, and execution performance
                        </p>
                    </div>
                    <Link
                        href="/dashboard/agents"
                        className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors"
                    >
                        <span>Agent studio</span>
                        <ChevronRight size={13} />
                    </Link>
                </div>

                <div className="grid grid-cols-3 gap-3 my-4">
                    <div className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/50">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Total Runs</p>
                        <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                            {data.totalRuns}
                        </p>
                    </div>
                    <div className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/50">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Success Rate</p>
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                            {data.successRate}
                        </p>
                    </div>
                    <div className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/50">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Hours Saved</p>
                        <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                            {data.timeSavedHours}h
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                    {data.recentRuns.map((run) => (
                        <div key={run.id} className="py-2.5 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                                        {run.agentName}
                                    </p>
                                </div>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                    Trigger: {run.trigger} • {run.duration}
                                </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <span
                                    className={cn(
                                        'text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border',
                                        run.status === 'Success' &&
                                            'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/40',
                                        run.status === 'Running' &&
                                            'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200/60 dark:border-blue-800/40 animate-pulse',
                                        run.status === 'Failed' &&
                                            'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 border-red-200/60 dark:border-red-800/40'
                                    )}
                                >
                                    {run.status}
                                </span>
                                <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
                                    {run.executedAt}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 mt-2">
                <Link
                    href="/dashboard/agents"
                    className="w-full py-2 flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg transition-colors border border-neutral-200/60 dark:border-neutral-800"
                >
                    <span>Configure Automations</span>
                    <ArrowRight size={13} />
                </Link>
            </div>
        </div>
    )
}
