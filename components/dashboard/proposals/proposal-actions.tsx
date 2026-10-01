'use client'

import React, { useState, useRef, useEffect } from 'react'
import { MoreHorizontal, Eye, Pencil, MessageSquare, RefreshCw, Trash2, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Lead } from '@/lib/lead-mock-data'

interface ProposalActionsProps {
    proposal: Lead
    onViewDetails: (lead: Lead) => void
}

export function ProposalActions({ proposal, onViewDetails }: ProposalActionsProps) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        if (open) {
            document.addEventListener('mousedown', handleClickOutside)
        }
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [open])

    const menuItems = [
        {
            label: 'View Details',
            icon: Eye,
            onClick: () => {
                onViewDetails(proposal)
                setOpen(false)
            },
        },
        {
            label: 'Edit Proposal',
            icon: Pencil,
            onClick: () => setOpen(false),
        },
        {
            label: 'Resend Proposal',
            icon: Send,
            onClick: () => setOpen(false),
        },
        {
            label: 'Add Note',
            icon: MessageSquare,
            onClick: () => setOpen(false),
        },
        {
            label: 'Change Status',
            icon: RefreshCw,
            onClick: () => setOpen(false),
        },
        {
            label: 'Delete',
            icon: Trash2,
            onClick: () => setOpen(false),
            destructive: true,
        },
    ]

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                id={`proposal-actions-${proposal.id}`}
                onClick={() => setOpen((prev) => !prev)}
                className="p-1.5 rounded-md text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
                <MoreHorizontal size={16} />
            </button>

            {open && (
                <div className="absolute right-0 top-full mt-1.5 z-50 w-44 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg overflow-hidden">
                    {menuItems.map((item, idx) => {
                        const Icon = item.icon
                        return (
                            <button
                                key={idx}
                                type="button"
                                onClick={item.onClick}
                                className={cn(
                                    'w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors text-left',
                                    item.destructive
                                        ? 'text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10'
                                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                                )}
                            >
                                <Icon size={13} />
                                {item.label}
                            </button>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
