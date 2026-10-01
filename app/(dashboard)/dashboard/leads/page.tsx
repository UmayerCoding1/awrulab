'use client'

import React, { useState, useMemo, Activity } from 'react'
import { leadMockData, Lead } from '@/lib/lead-mock-data'
import { LeadsHeader } from '@/components/dashboard/leads/leads-header'
import { LeadsTable } from '@/components/dashboard/leads/leads-table'
import { LeadDetails } from '@/components/dashboard/leads/lead-details'
import { LeadsFiltersAndActions } from '@/components/dashboard/leads/lead-filters-and-action'
import { LeadsPagination } from '@/components/dashboard/leads/leads-pagination'
import { AddLeads } from '@/components/dashboard/leads/add-leads'

export default function LeadsPage() {
    const [leads, setLeads] = useState<Lead[]>(leadMockData)
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(15);
    const [isShowAddLeadsForm, setIsShowLeadsForm] = useState<boolean>(false);

    const totalItems = leads.length
    const totalPages = Math.ceil(totalItems / pageSize) || 1

    const paginatedLeads = useMemo(() => {
        const start = (currentPage - 1) * pageSize
        return leads.slice(start, start + pageSize)
    }, [leads, currentPage, pageSize]);

    const favoriteLeads = useMemo(() => {
        return leads.filter((lead) => lead.isFavorite);
    }, [leads]);

    const toggleShowAddLeadsModal = () => {
        setIsShowLeadsForm(!isShowAddLeadsForm);
    }

    const handleAddLead = (newLead: Lead) => {
        setLeads((prev) => [newLead, ...prev])
    }

    return (
        <div className="h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
            <div className="sticky top-0 z-20 shrink-0 bg-white dark:bg-neutral-900">
                <LeadsHeader onAddLead={() => { }} favoriteLeads={favoriteLeads} showModalFn={toggleShowAddLeadsModal} />
                <LeadsFiltersAndActions showAddLeadsForm={toggleShowAddLeadsModal} />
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

            <Activity mode={isShowAddLeadsForm ? 'visible' : 'hidden'}>
                <AddLeads showModalFn={toggleShowAddLeadsModal} onAddLead={handleAddLead} />
            </Activity>
        </div>
    )
}

