'use client'

import React, { useState } from 'react'
import { leadMockData, Lead } from '@/lib/lead-mock-data'
import { LeadsHeader } from '@/components/dashboard/leads/leads-header'
import { LeadsTable } from '@/components/dashboard/leads/leads-table'
import { LeadDetails } from '@/components/dashboard/leads/lead-details'
import { LeadsFiltersAndActions } from '@/components/dashboard/leads/lead-filters-and-action'

export default function LeadsPage() {
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

    return (
        <div className="h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
            <div className="sticky top-0 z-20 shrink-0 bg-white dark:bg-neutral-900">
                <LeadsHeader onAddLead={() => { }} />
                <LeadsFiltersAndActions />
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                <LeadsTable leads={leadMockData} onViewDetails={setSelectedLead} />
            </div>

            <LeadDetails lead={selectedLead} onClose={() => setSelectedLead(null)} />
        </div>
    )
}
