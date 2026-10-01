'use client'

import React, { useState, useMemo } from 'react'
import { leadMockData, Lead } from '@/lib/lead-mock-data'
import { ProposalsHeader } from '@/components/dashboard/proposals/proposals-header'
import { ProposalsTable } from '@/components/dashboard/proposals/proposals-table'
import { ProposalDetails } from '@/components/dashboard/proposals/proposal-details'
import { ProposalsFiltersAndActions } from '@/components/dashboard/proposals/proposals-filters-and-actions'
import { LeadsPagination } from '@/components/dashboard/leads/leads-pagination'
import { ProposalsStats } from '@/components/dashboard/proposals/proposals-stats'

export default function ProposalsPage() {
    const [proposals] = useState<Lead[]>(
        leadMockData.filter((lead) => lead.status === 'PROPOSAL_SENT')
    )
    const [selectedProposal, setSelectedProposal] = useState<Lead | null>(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(15)

    const totalItems = proposals.length
    const totalPages = Math.ceil(totalItems / pageSize) || 1

    const paginatedProposals = useMemo(() => {
        const start = (currentPage - 1) * pageSize
        return proposals.slice(start, start + pageSize)
    }, [proposals, currentPage, pageSize])

    const favoriteProposals = useMemo(() => {
        return proposals.filter((p) => p.isFavorite)
    }, [proposals])

    return (
        <div className="h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
            <div className="sticky top-0 z-20 shrink-0 bg-white dark:bg-neutral-900">
                <ProposalsHeader favoriteLeads={favoriteProposals} />
                <ProposalsFiltersAndActions />
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                <div className="px-3 sm:px-4 pt-3">
                    <ProposalsStats proposals={proposals} />
                </div>
                <div className="px-3 sm:px-4">
                    <ProposalsTable proposals={paginatedProposals} onViewDetails={setSelectedProposal} />
                </div>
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

            <ProposalDetails proposal={selectedProposal} onClose={() => setSelectedProposal(null)} />
        </div>
    )
}
