'use client'

import React from 'react'
import { Search, X, ChevronDown } from 'lucide-react'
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

export function LeadsFilters({ filters, onFilterChange, availableSources, availableServices }: LeadsFiltersProps) {
    const hasActiveFilters =
        filters.search !== '' ||
        filters.status !== '' ||
        filters.priority !== '' ||
        filters.source !== '' ||
        filters.service !== ''

    const resetFilters = () => {
        onFilterChange({ search: '', status: '', priority: '', source: '', service: '' })
    }

    return (
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <div className="relative flex-1 min-w-0 sm:max-w-xs">
                <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 pointer-events-none"
                />
                <input
                    id="leads-search"
                    type="text"
                    placeholder="Search leads..."
                    value={filters.search}
                    onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
                    className="w-full h-9 pl-9 pr-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-sm placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 transition-colors"
                />
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                    <select
                        id="leads-filter-status"
                        value={filters.status}
                        onChange={(e) => onFilterChange({ ...filters, status: e.target.value as LeadStatus | '' })}
                        className={selectClass}
                    >
                        {statusOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                </div>

                <div className="relative">
                    <select
                        id="leads-filter-priority"
                        value={filters.priority}
                        onChange={(e) => onFilterChange({ ...filters, priority: e.target.value as LeadPriority | '' })}
                        className={selectClass}
                    >
                        {priorityOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                </div>

                <div className="relative">
                    <select
                        id="leads-filter-source"
                        value={filters.source}
                        onChange={(e) => onFilterChange({ ...filters, source: e.target.value })}
                        className={selectClass}
                    >
                        <option value="">All Sources</option>
                        {availableSources.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                    <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                </div>

                <div className="relative">
                    <select
                        id="leads-filter-service"
                        value={filters.service}
                        onChange={(e) => onFilterChange({ ...filters, service: e.target.value })}
                        className={selectClass}
                    >
                        <option value="">All Services</option>
                        {availableServices.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                    <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                </div>

                {hasActiveFilters && (
                    <button
                        type="button"
                        id="leads-clear-filters"
                        onClick={resetFilters}
                        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 text-xs font-medium hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <X size={12} />
                        Clear
                    </button>
                )}
            </div>
        </div>
    )
}
