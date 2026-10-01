'use client'

import React from 'react'
import { Calendar, ArrowUpDown, Copy, Star, FileText } from 'lucide-react'
import { Lead } from '@/lib/lead-mock-data'
import { PriorityBadge, formatBudget, formatDate, getSourceBadge } from '@/components/dashboard/leads/lead-badge'
import { ProposalActions } from './proposal-actions'
import { Priority } from '@/components/dashboard/leads/priority'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ProposalsTableProps {
    proposals: Lead[]
    onViewDetails: (lead: Lead) => void
}

const tableColumns = [
    { label: 'Priority', hideOnMobile: true },
    { label: 'Client Name', hideOnMobile: false },
    { label: 'Contact', hideOnMobile: true },
    { label: 'Company', hideOnMobile: true },
    { label: '$Budget', hideOnMobile: false },
    { label: 'Address', hideOnMobile: true },
    { label: 'Proposal Date', hideOnMobile: true },
    { label: 'Follow-up', hideOnMobile: true },
    { label: 'Source', hideOnMobile: true },
    { label: 'Service / Tag', hideOnMobile: true },
    { label: 'Action', hideOnMobile: false },
]

export function ProposalsTable({ proposals, onViewDetails }: ProposalsTableProps) {
    if (proposals.length === 0) {
        return (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs">
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                    <div className="size-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                        <FileText size={18} className="text-neutral-400 dark:text-neutral-500" />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white">No proposals found</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                            Try adjusting your search or filters.
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="rounded- mt-2 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                    <thead className='border-collapse bg-neutral-100'>
                        <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-800/30">
                            <th className="text-left px-2 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 whitespace-nowrap border border-neutral-200 ">
                                <input type="checkbox" name="" id="" />
                            </th>
                            {tableColumns.map((col, inx) => (
                                <th
                                    key={inx}
                                    className={cn(
                                        'text-left px-1 font-semibold text-neutral-500 dark:text-neutral-400 whitespace-nowrap border border-neutral-200 ',
                                        col.hideOnMobile && 'hidden md:table-cell'
                                    )}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                        {proposals.map((proposal) => (
                            <tr
                                key={proposal.id}
                                className="group transition-colors "
                            >
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap flex items-center gap-2">
                                    <input type="checkbox" name="" id="" />
                                    <Star size={13} className={cn(
                                        'cursor-pointer',
                                        proposal.isFavorite && 'fill-blue-500 stroke-0'
                                    )} />
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <Priority status={proposal.priority} />
                                </td>
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-1">
                                        <Image
                                            src={proposal.avatar}
                                            alt={proposal.name}
                                            width={100}
                                            height={100}
                                            className="object-cover w-7 h-7 rounded-full"
                                        />
                                        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                            {proposal.name}
                                        </span>
                                    </div>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <div className="text-xs text-neutral-600 dark:text-neutral-300 font-medium">
                                        <p>{proposal.email}</p>
                                        <p>{proposal.phone}</p>
                                    </div>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                                        {proposal.company}
                                    </span>
                                </td>
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <span className="text-sm font-medium text-neutral-900 dark:text-white tabular-nums">
                                        {formatBudget(proposal.budget, proposal.currency)}
                                    </span>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-medium text-neutral-500">{proposal.address.slice(0, 20)}</p>
                                        <Copy size={13} className="cursor-pointer" />
                                    </div>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                        {formatDate(proposal.createdAt)}
                                    </span>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    {proposal.nextFollowUpAt ? (
                                        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                                            <Calendar size={12} className="text-neutral-400 dark:text-neutral-500" />
                                            {formatDate(proposal.nextFollowUpAt)}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-neutral-300 dark:text-neutral-600">—</span>
                                    )}
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    {getSourceBadge(proposal.source)}
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    {proposal.service}
                                </td>
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <ProposalActions proposal={proposal} onViewDetails={onViewDetails} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
