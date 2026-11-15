'use client'

import React, { useState, useRef, useEffect } from 'react'
import { MoreHorizontal, Eye, Pencil, MessageSquare, RefreshCw, Trash2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Lead } from '@/lib/lead-mock-data'
import { Button } from '@/components/ui/button'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useToast } from '@/provider/toster-provider'
import useLeads from '@/hooks/useLeads'
import { useRouter } from 'next/navigation'

interface LeadActionsProps {
    lead: Lead
}

export function LeadActions({ lead }: LeadActionsProps) {
    const {refetch} = useLeads();
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null);
    const [openDeleteDialog, setOpenDeleteDialog] = useState<{
        action: boolean
        leadId: string | null
    }>({
        action: false,
        leadId: null,
    });
    const {showToast} = useToast();
    const router = useRouter();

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
               router.push(`/dashboard/leads/${lead.id}`)
                setOpen(false)
            }
        },
        {
            label: 'Edit',
            icon: Pencil,
            onClick: () => {
                router.push(`/dashboard/leads/${lead.id}/edit`)
                setOpen(false)
            }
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
            onClick: () => setOpenDeleteDialog({ action: true, leadId: lead.id?.toString() || null }),
            destructive: true,
        },
    ];


    const handleLeadDelete = async (leadId: string) => {
       
        try {
            const response :ApiResponse = await axiosInstance.delete(`/leads/${leadId}`)
            if(response.success) {
                showToast({
                    title: 'Success',
                    subTitle: 'Lead deleted successfully',
                    duration: 2000,
                    variant: 'success',
                })
                setOpenDeleteDialog({ action: false, leadId: null })
                setOpen(false);
                refetch();
            }
        } catch (error) {
            console.error('Error deleting lead:', error)
        }
        
    }
    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                id={`lead-actions-${lead.id}`}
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

            {openDeleteDialog.action && (
                <div className='fixed inset-0 z-90 w-full h-screen bg-black/20'>
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-key-title"
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div
                            // onClick={() => setKeyToDelete(null)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
                        />
                        <div className="relative w-full max-w-md rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-2xl z-10 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150">
                            <button
                                type="button"
                                // onClick={() => setKeyToDelete(null)}
                                aria-label="Close modal"
                                className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                            >
                                <X className="size-5" />
                            </button>

                            <div className="size-11 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/40 flex items-center justify-center text-[#EF4444]">
                                <Trash2 className="size-5" />
                            </div>

                            <div className="space-y-1">
                                <h2
                                    id="delete-key-title"
                                    className="text-lg font-semibold text-[#111827] dark:text-white font-heading"
                                >
                                    Delete lead
                                </h2>
                                <p className="text-sm text-[#6B7280] dark:text-neutral-400">
                                    Are you sure you want to delete this lead?
                                </p>
                                <p className="text-xs font-medium text-[#EF4444]">
                                    This action cannot be undone.
                                </p>
                            </div>



                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-neutral-800">
                                <Button
                                    type="button"
                                    variant="outline"
                                    // onClick={() => setKeyToDelete(null)}
                                    className="cursor-pointer border-gray-200 dark:border-neutral-700 text-[#111827] dark:text-white"
                                >
                                    Cancel
                                </Button>
                                <button
                                    type="button"
                                    onClick={() => handleLeadDelete(openDeleteDialog.leadId as string)}
                                    className="px-4 py-2 rounded-lg bg-[#EF4444] hover:bg-red-600 active:bg-red-700 text-white text-sm font-medium shadow-xs transition-colors cursor-pointer"
                                >
                                    Delete Lead
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
