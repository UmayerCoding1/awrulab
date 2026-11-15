'use client'

import React from 'react'
import { Calendar, ArrowUpDown, Copy, Star } from 'lucide-react'
import { Lead } from '@/lib/lead-mock-data'
import { StatusBadge, PriorityBadge, formatBudget, formatDate, getSourceBadge } from './lead-badge'
import { LeadActions } from './lead-actions'
import { Priority } from './priority'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LeadsTableProps {
    leads: Lead[]
    onViewDetails: (lead: Lead) => void
}

const tableColumns = [
    { label: 'Priority', hideOnMobile: true },
    { label: 'Client Name', hideOnMobile: false },
    { label: 'Contact', hideOnMobile: true },
    { label: 'Company', hideOnMobile: true },
    { label: '$Budget', hideOnMobile: false },
    { label: 'Address', hideOnMobile: true },
    { label: 'Status', hideOnMobile: false },
    { label: 'Date', hideOnMobile: true },
    { label: 'Last Contact', hideOnMobile: true },
    { label: 'Source', hideOnMobile: true },
    { label: 'Service / Tag', hideOnMobile: true },
    { label: 'Action', hideOnMobile: false },
]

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
        <div className="rounded- mt-2  border border-neutral-200 dark:border-neutral-800 bg-white h-full max-h-[calc(100vh-200px)] overflow-scroll dark:bg-neutral-900 shadow-xs  scrollbar-hide">
         
            <div className="">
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
                        {leads.map((lead) => (
                            <tr
                                key={lead.id}
                                className="group transition-colors "
                            >
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap flex items-center gap-2">
                                    <input type="checkbox" name="" id="" />
                                    <Star size={13} className={cn(
                                        'cursor-pointer     ',
                                        lead.isFavorite && 'fill-blue-500 stroke-0'
                                    )} />
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <Priority status={lead.priority} />
                                </td>
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-1">
                                        <Image
                                            src={lead.avatar || ''}
                                            alt={lead.name}
                                            width={100}
                                            height={100}
                                            className="object-cover w-7 h-7 rounded-full"
                                        />
                                        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                            {lead.name}
                                        </span>
                                    </div>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <div className="text-xs text-neutral-600 dark:text-neutral-300 font-medium">
                                        <p>{lead.email}</p>
                                        <p>{lead.phone}</p>
                                    </div>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                                        {lead.company}
                                    </span>
                                </td>
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <span className="text-sm font-medium text-neutral-900 dark:text-white tabular-nums">
                                        {formatBudget(lead.budget, lead.currency)}
                                    </span>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-medium text-neutral-500">{lead.address.slice(0, 20)}</p>
                                        <Copy size={13} className="cursor-pointer" />
                                    </div>
                                </td>
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <StatusBadge status={lead.status} />
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    {lead.nextFollowUpAt ? (
                                        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                                            <Calendar size={12} className="text-neutral-400 dark:text-neutral-500" />
                                            {formatDate(lead.nextFollowUpAt)}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-neutral-300 dark:text-neutral-600">—</span>
                                    )}
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                        {formatDate(lead?.createdAt || '')}
                                    </span>
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    {getSourceBadge(lead.source)}
                                </td>
                                <td className="hidden md:table-cell px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    {lead.service}
                                </td>
                                <td className="px-2 border border-neutral-200 dark:border-neutral-800 py-2 whitespace-nowrap">
                                    <LeadActions lead={lead} onViewDetails={onViewDetails} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
