'use client'

import React, { useState } from 'react'
import { Search, X, ChevronDown, ListFilter } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LeadStatus, LeadPriority } from '@/lib/lead-mock-data'

export interface LeadsFiltersState {
    search: string
    status: LeadStatus | ''
    priority: LeadPriority | ''
    source: string
    service: string
}

interface LeadsFiltersProps {
    filters: LeadsFiltersState
    onFilterChange: (filters: LeadsFiltersState) => void
    availableSources: string[]
    availableServices: string[]
}

const statusOptions: { value: LeadStatus | ''; label: string }[] = [
    { value: '', label: 'All Statuses' },
    { value: 'NEW', label: 'New' },
    { value: 'CONTACTED', label: 'Contacted' },
    { value: 'QUALIFIED', label: 'Qualified' },
    { value: 'PROPOSAL_SENT', label: 'Proposal Sent' },
    { value: 'NEGOTIATION', label: 'Negotiation' },
    { value: 'WON', label: 'Won' },
    { value: 'LOST', label: 'Lost' },
]

const priorityOptions: { value: LeadPriority | ''; label: string }[] = [
    { value: '', label: 'All Priorities' },
    { value: 'LOW', label: 'Low' },
    { value: 'MEDIUM', label: 'Medium' },
    { value: 'HIGH', label: 'High' },
]

const selectClass =
    'appearance-none h-9 pl-3 pr-8 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 transition-colors cursor-pointer'

export function LeadsFilters() {
    const [showFilterModal, setShowFilterModal] = useState<boolean>(false);
    const [totalFilters, setTotalFilters] = useState<number | null>(null)

    return (
        <div>
            <div className='flex items-center gap-2 border px-3 py-2 rounded-lg border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-neutral-700 dark:text-neutral-300'>
                <ListFilter size={13} strokeWidth={2.5} />
                <p className='text-xs font-medium'>Filter</p>
                {totalFilters && (
                    <span className='rounded-full w-4 h-4 font-medium bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] text-neutral-900 dark:text-white'>
                        {totalFilters}
                    </span>
                )}
                <ChevronDown size={12} strokeWidth={2.5} />
            </div>
        </div>
    )
}
