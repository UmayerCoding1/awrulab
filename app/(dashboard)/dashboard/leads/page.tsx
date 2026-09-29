'use client'

import React, { useState, useMemo } from 'react'
import { leadMockData, Lead } from '@/lib/lead-mock-data'
import { LeadsHeader } from '@/components/dashboard/leads/leads-header'
import { LeadsStats } from '@/components/dashboard/leads/leads-stats'
import { LeadsFilters, LeadsFiltersState } from '@/components/dashboard/leads/leads-filters'
import { LeadsTable } from '@/components/dashboard/leads/leads-table'
import { LeadDetails } from '@/components/dashboard/leads/lead-details'
import { LeadsFiltersAndActions } from '@/components/dashboard/leads/lead-filters-and-action'

const defaultFilters: LeadsFiltersState = {
    search: '',
    status: '',
    priority: '',
    source: '',
    service: '',
}

export default function LeadsPage() {
    const [filters, setFilters] = useState<LeadsFiltersState>(defaultFilters)
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

    const availableSources = useMemo(
        () => Array.from(new Set(leadMockData.map((l) => l.source))).sort(),
        []
    )

    const availableServices = useMemo(
        () => Array.from(new Set(leadMockData.map((l) => l.service))).sort(),
        []
    )

    const filteredLeads = useMemo(() => {
        return leadMockData.filter((lead) => {
            const searchLower = filters.search.toLowerCase()
            if (
                searchLower &&
                !lead.name.toLowerCase().includes(searchLower) &&
                !lead.email.toLowerCase().includes(searchLower) &&
                !lead.company.toLowerCase().includes(searchLower)
            ) {
                return false
            }
            if (filters.status && lead.status !== filters.status) return false
            if (filters.priority && lead.priority !== filters.priority) return false
            if (filters.source && lead.source !== filters.source) return false
            if (filters.service && lead.service !== filters.service) return false
            return true
        })
    }, [filters])

    return (
        <div className="bg-gray-100 dark:bg-neutral-900 h-screen">
            <LeadsHeader onAddLead={() => { }} />
            <LeadsFiltersAndActions />
            {/* <LeadsStats leads={leadMockData} /> */}
            {/* <LeadsFilters
                filters={filters}
                onFilterChange={setFilters}
                availableSources={availableSources}
                availableServices={availableServices}
            /> */}
            {/* <LeadsTable leads={filteredLeads} onViewDetails={setSelectedLead} /> */}
            {/* <LeadDetails lead={selectedLead} onClose={() => setSelectedLead(null)} /> */}
        </div>
    )
}
