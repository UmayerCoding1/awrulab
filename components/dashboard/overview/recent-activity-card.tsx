import React from 'react'
import Link from 'next/link'
import { ArrowRight, UserPlus, FolderPlus, FileText, ShoppingBag, Zap } from 'lucide-react'
import { recentActivityData, ActivityStreamItem } from '@/lib/awrulab-moke-data'

export function RecentActivityCard({ activities = recentActivityData }: { activities?: ActivityStreamItem[] }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                            Recent Activity
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Live event timeline across teams, store, and automations
                        </p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        Live
                    </span>
                </div>

                <div className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                    {activities.map((act) => (
                        <div key={act.id} className="py-3 flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5 min-w-0">
                                <div className="p-1.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 shrink-0 mt-0.5">
                                    {act.category === 'lead' && <UserPlus size={13} />}
                                    {act.category === 'project' && <FolderPlus size={13} />}
                                    {act.category === 'proposal' && <FileText size={13} />}
                                    {act.category === 'store' && <ShoppingBag size={13} />}
                                    {act.category === 'system' && <Zap size={13} />}
                                </div>
                                <div className="min-w-0 text-xs">
                                    <p className="text-neutral-800 dark:text-neutral-200 leading-relaxed">
                                        <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                                            {act.user}
                                        </span>{' '}
                                        {act.action}{' '}
                                        <span className="font-medium text-neutral-900 dark:text-neutral-100">
                                            {act.target}
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <span className="text-[11px] text-neutral-400 dark:text-neutral-500 shrink-0">
                                {act.timeAgo}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 mt-2">
                <Link
                    href="/dashboard/analytics"
                    className="w-full py-2 flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg transition-colors border border-neutral-200/60 dark:border-neutral-800"
                >
                    <span>View Full Audit Log</span>
                    <ArrowRight size={13} />
                </Link>
            </div>
        </div>
    )
}
