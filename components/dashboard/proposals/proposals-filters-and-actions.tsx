'use client'

import { cn } from '@/lib/utils'
import { ChevronDown, Grid2X2, Package, Plus, RefreshCcw, SquareCheck, Upload } from 'lucide-react'
import React, { useState } from 'react'
import { PrimaryButton } from '@/components/primary-button'

interface ProposalsFiltersAndActionsProps {
    showAddForm?: (show: boolean) => void
}

const chipClass = 'shrink-0 flex items-center gap-1.5 sm:gap-2 border px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap text-xs font-medium'

const statusFilters = ['All', 'Draft', 'Sent', 'Accepted', 'Rejected', 'Expired']

export const ProposalsFiltersAndActions = ({ showAddForm }: ProposalsFiltersAndActionsProps) => {
    const [isUpdating, setIsUpdating] = useState<boolean>(false)
    const [activeFilter, setActiveFilter] = useState<string>('All')
    const [totalSelected, setTotalSelected] = useState<number | null>(0)

    return (
        <div className='border-b px-3 sm:px-4 py-2 sm:py-2.5 w-full flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-2 overflow-x-auto scrollbar-none bg-white dark:bg-neutral-900 select-none'>
            <div className='flex items-center gap-1.5 sm:gap-2 shrink-0'>
                <div className={cn(
                    chipClass,
                    totalSelected !== null && totalSelected > 0
                        ? 'text-neutral-900 dark:text-white'
                        : 'text-neutral-500 dark:text-neutral-400'
                )}>
                    <SquareCheck
                        size={13}
                        strokeWidth={2.5}
                        className={cn(totalSelected !== null && totalSelected > 0 && 'text-primary')}
                    />
                    {totalSelected !== null && totalSelected > 0 && (
                        <span>{totalSelected}</span>
                    )}
                    <p>Selected</p>
                </div>

                <div
                    className={cn(
                        chipClass,
                        isUpdating
                            ? 'text-neutral-900 dark:text-white'
                            : 'text-neutral-500 dark:text-neutral-400'
                    )}
                    onClick={() => setIsUpdating((prev) => !prev)}
                >
                    <RefreshCcw size={13} strokeWidth={2.5} className={cn(isUpdating && 'animate-spin')} />
                    <p>Update</p>
                </div>

                <div className={cn(chipClass, 'text-neutral-700 dark:text-neutral-300')}>
                    <Grid2X2 size={13} strokeWidth={2} />
                    <p>Columns</p>
                    <ChevronDown size={12} strokeWidth={2.5} />
                </div>

                <div className='flex items-center gap-1'>
                    {statusFilters.map((filter) => (
                        <button
                            key={filter}
                            type='button'
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                'px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap',
                                activeFilter === filter
                                    ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900'
                                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className='flex items-center gap-1.5 sm:gap-2.5 shrink-0'>
                <PrimaryButton
                    className='text-xs rounded-lg font-medium h-8 sm:h-9 min-h-8 sm:min-h-9 shrink-0 whitespace-nowrap'
                    childBtnStyleClass='px-2.5 sm:px-3 rounded-lg py-0'
                    onClick={() => showAddForm?.(true)}
                >
                    <Plus size={13} strokeWidth={2.5} />
                    <span>Add New</span>
                </PrimaryButton>

                <PrimaryButton variant='outline' className='text-xs rounded-lg font-medium h-8 sm:h-9 min-h-8 sm:min-h-9 shrink-0 whitespace-nowrap' childBtnStyleClass='px-2.5 sm:px-3 rounded-lg py-0'>
                    <Upload size={13} strokeWidth={2} />
                    <span>Import / Export</span>
                </PrimaryButton>

                <div className={cn(chipClass, 'text-neutral-700 dark:text-neutral-300')}>
                    <Package size={13} strokeWidth={2} />
                    <p>Bulk Action</p>
                    <ChevronDown size={12} strokeWidth={2.5} />
                </div>
            </div>
        </div>
    )
}
