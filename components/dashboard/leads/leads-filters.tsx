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
            <div className='flex items-center gap-2 border px-3 py-2 rounded-md bg-white dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700 cursor-pointer hover:bg-neutral-100 hover:dark:bg-neutral-600'>
                <ListFilter size={13} strokeWidth={3} />
                <p className='text-sm font-medium'>Filter</p>
                {totalFilters && <span className=' rounded-full w-5 h-5 font-medium bg-blue-100 flex items-center justify-center text-sm text-black'>{totalFilters}</span>}
            </div>
        </div>
    )
}
