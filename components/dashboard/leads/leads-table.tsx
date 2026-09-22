'use client'

import React from 'react'
import { Calendar, ArrowUpDown } from 'lucide-react'
import { Lead } from '@/lib/lead-mock-data'
import { StatusBadge, PriorityBadge, formatBudget, formatDate } from './lead-badge'
import { LeadActions } from './lead-actions'

interface LeadsTableProps {
    leads: Lead[]
    onViewDetails: (lead: Lead) => void
}

export function LeadsTable({ leads, onViewDetails }: LeadsTableProps) {
    if (leads.length === 0) {
        return (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs">
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                    <div className="size-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                        <ArrowUpDown size={18} className="text-neutral-400 dark:text-neutral-500" />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white">No leads found</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                            Try adjusting your search or filters.
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-800/30">
                            <th className="text-left px-5 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Lead
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Company
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Service
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Source
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Status
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Priority
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Budget
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Next Follow-up
                            </th>
                            <th className="text-left px-4 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                                Created
                            </th>
                            <th className="px-4 py-3.5" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                        {leads.map((lead) => (
                            <tr
                                key={lead.id}
                                className="group hover:bg-neutral-50/70 dark:hover:bg-neutral-800/40 transition-colors"
                            >
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <button
                                        type="button"
                                        onClick={() => onViewDetails(lead)}
                                        className="text-left group-hover:text-neutral-900 dark:group-hover:text-white transition-colors"
                                    >
                                        <p className="text-sm font-medium text-neutral-900 dark:text-white">
                                            {lead.name}
                                        </p>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                                            {lead.email}
                                        </p>
                                    </button>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <span className="text-sm text-neutral-700 dark:text-neutral-300">
                                        {lead.company}
                                    </span>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <span className="text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-md font-medium">
                                        {lead.service}
                                    </span>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                        {lead.source}
                                    </span>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <StatusBadge status={lead.status} />
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <PriorityBadge priority={lead.priority} />
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <span className="text-sm font-medium text-neutral-900 dark:text-white tabular-nums">
                                        {formatBudget(lead.budget, lead.currency)}
                                    </span>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    {lead.nextFollowUpAt ? (
                                        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                                            <Calendar size={12} className="text-neutral-400 dark:text-neutral-500" />
                                            {formatDate(lead.nextFollowUpAt)}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-neutral-300 dark:text-neutral-600">—</span>
                                    )}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                        {formatDate(lead.createdAt)}
                                    </span>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <LeadActions lead={lead} onViewDetails={onViewDetails} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="px-5 py-3 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-800/20">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Showing {leads.length} lead{leads.length !== 1 ? 's' : ''}
                </p>
            </div>
        </div>
    )
}
