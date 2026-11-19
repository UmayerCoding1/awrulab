'use client'

import React, { useState, useMemo, Activity } from 'react'
import { Lead } from '@/lib/lead-mock-data'
import { LeadsHeader } from '@/components/dashboard/leads/leads-header'
import { LeadsTable } from '@/components/dashboard/leads/leads-table'
import { LeadDetails } from '@/components/dashboard/leads/lead-details'
import { LeadsFiltersAndActions } from '@/components/dashboard/leads/lead-filters-and-action'
import { LeadsPagination } from '@/components/dashboard/leads/leads-pagination'
import { useRouter } from 'next/navigation'
import useLeads from '@/hooks/useLeads'


export default function LeadsPage() {
    const {leads, isLoading,isFetching, error, refetch,onSearch} = useLeads()

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(15);
    const router = useRouter();

    const totalItems = leads.length
    const totalPages = Math.ceil(totalItems / pageSize) || 1

    const paginatedLeads = useMemo(() => {
        const start = (currentPage - 1) * pageSize
        return leads.slice(start, start + pageSize)
    }, [leads, currentPage, pageSize]);

    const favoriteLeads = useMemo(() => {
        return leads.filter((lead:Lead) => lead.isFavorite);
    }, [leads]);

    const toggleShowAddLeadsModal = () => {
        router.push('/dashboard/leads/add')
    }

 if(isLoading){
    return <div>Loading...</div>
 }

 {isFetching && !isLoading && (
    <span className="text-xs text-neutral-400">
        Searching...
    </span>
)}

    return (
        <div className="h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
            <div className="sticky top-0 z-20 shrink-0 bg-white dark:bg-neutral-900">
                <LeadsHeader favoriteLeads={favoriteLeads} showModalFn={toggleShowAddLeadsModal} onSearch={onSearch} />
                <LeadsFiltersAndActions showAddLeadsForm={toggleShowAddLeadsModal} onFiltersSearch={onSearch} />
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                <LeadsTable leads={paginatedLeads} onViewDetails={(lead) => router.push(`/dashboard/leads/${lead.id}`)} />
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

           


        </div>
    )
}

