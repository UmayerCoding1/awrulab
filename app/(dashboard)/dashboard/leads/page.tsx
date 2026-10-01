'use client'

import React, { useState, useMemo } from 'react'
import { leadMockData, Lead } from '@/lib/lead-mock-data'
import { LeadsHeader } from '@/components/dashboard/leads/leads-header'
import { LeadsTable } from '@/components/dashboard/leads/leads-table'
import { LeadDetails } from '@/components/dashboard/leads/lead-details'
import { LeadsFiltersAndActions } from '@/components/dashboard/leads/lead-filters-and-action'
import { LeadsPagination } from '@/components/dashboard/leads/leads-pagination'

export default function LeadsPage() {
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(15)

    const totalItems = leadMockData.length
    const totalPages = Math.ceil(totalItems / pageSize) || 1

    const paginatedLeads = useMemo(() => {
        const start = (currentPage - 1) * pageSize
        return leadMockData.slice(start, start + pageSize)
    }, [currentPage, pageSize]);

    const favoriteLeads = useMemo(() => {
        return leadMockData.filter((lead) => lead.isFavorite);
    }, []);



    return (
        <div className="h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
            <div className="sticky top-0 z-20 shrink-0 bg-white dark:bg-neutral-900">
                <LeadsHeader onAddLead={() => { }} favoriteLeads={favoriteLeads} />
                <LeadsFiltersAndActions />
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                <LeadsTable leads={paginatedLeads} onViewDetails={setSelectedLead} />
            </div>

            <div className="shrink-0">
                <LeadsPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    pageSize={pageSize}
                    totalItems={totalItems}
                    onPageChange={setCurrentPage}
                    onPageSizeChange={setPageSize}
                />
            </div>

            <LeadDetails lead={selectedLead} onClose={() => setSelectedLead(null)} />
        </div>
    )
}
