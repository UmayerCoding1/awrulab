'use client'

import React from 'react'
import { Plus } from 'lucide-react'

interface LeadsHeaderProps {
    onAddLead: () => void
}

export function LeadsHeader({ onAddLead }: LeadsHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    Leads
                </h1>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Manage prospects, track conversations, and turn opportunities into clients.
                </p>
            </div>
            <button
                type="button"
                id="add-lead-btn"
                onClick={onAddLead}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors shrink-0"
            >
                <Plus size={16} />
                Add Lead
            </button>
        </div>
    )
}
