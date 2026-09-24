import React from 'react'
import Link from 'next/link'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { recentLeadsData, RecentLeadItem } from '@/lib/awrulab-moke-data'
import { cn } from '@/lib/utils'

export function RecentLeadsCard({ leads = recentLeadsData }: { leads?: RecentLeadItem[] }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                            Recent Leads
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Latest prospect inquiries and inquiries status
                        </p>
                    </div>
                    <Link
                        href="/dashboard/leads"
                        className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors"
                    >
                        <span>View all</span>
                        <ChevronRight size={13} />
                    </Link>
                </div>

                <div className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                    {leads.map((lead) => (
                        <div key={lead.id} className="py-3 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                                        {lead.name}
                                    </p>
                                    <span className="text-xs text-neutral-400 dark:text-neutral-500 truncate">
                                        ({lead.company})
                                    </span>
                                </div>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                                    {lead.service} • Value: {lead.budget}
                                </p>
                            </div>

                            <div className="flex flex-col items-end gap-1 shrink-0">
                                <span
                                    className={cn(
                                        'text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border',
                                        lead.status === 'NEGOTIATION' &&
                                            'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 border-orange-200/60 dark:border-orange-800/40',
                                        lead.status === 'QUALIFIED' &&
                                            'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400 border-violet-200/60 dark:border-violet-800/40',
                                        lead.status === 'PROPOSAL_SENT' &&
                                            'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200/60 dark:border-amber-800/40',
                                        lead.status === 'NEW' &&
                                            'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200/60 dark:border-blue-800/40'
                                    )}
                                >
                                    {lead.status.replace('_', ' ')}
                                </span>
                                <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
                                    {lead.createdAt}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 mt-2">
                <Link
                    href="/dashboard/leads"
                    className="w-full py-2 flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg transition-colors border border-neutral-200/60 dark:border-neutral-800"
                >
                    <span>Manage Lead Pipeline</span>
                    <ArrowRight size={13} />
                </Link>
            </div>
        </div>
    )
}
