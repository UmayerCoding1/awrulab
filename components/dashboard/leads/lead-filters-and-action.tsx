'use client'
import { cn } from '@/lib/utils';
import { ChevronDown, Grid2X2, Package, Plus, RefreshCcw, SquareCheck, Upload } from 'lucide-react'
import React, { useState } from 'react'
import { LeadsFilters } from './leads-filters';
import { PrimaryButton } from '@/components/primary-button';

const chipClass = 'flex items-center gap-2 border px-3 py-2 rounded-lg border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors'

export const LeadsFiltersAndActions = () => {
    const [isUpdateData, setIsUpdateData] = useState<boolean>(false);
    const [totalSelectedLeads, setTotalSelectedLeads] = useState<number | null>(0)
    return (
        <div className='border-b px-4 py-2.5 w-full flex items-center justify-between bg-white dark:bg-neutral-900'>
            <div className='flex items-center gap-2'>
                <div className={cn(
                    chipClass,
                    totalSelectedLeads !== null && totalSelectedLeads > 0
                        ? 'text-neutral-900 dark:text-white'
                        : 'text-neutral-500 dark:text-neutral-400'
                )}>
                    <SquareCheck
                        size={13}
                        strokeWidth={2.5}
                        className={cn(totalSelectedLeads !== null && totalSelectedLeads > 0 && 'text-primary')}
                    />
                    {totalSelectedLeads !== null && totalSelectedLeads > 0 && (
                        <span className='text-xs font-medium'>{totalSelectedLeads}</span>
                    )}
                    <p className='text-xs font-medium'>Selected</p>
                </div>

                <div
                    className={cn(
                        chipClass,
                        isUpdateData
                            ? 'text-neutral-900 dark:text-white'
                            : 'text-neutral-500 dark:text-neutral-400'
                    )}
                    onClick={() => setIsUpdateData((prev) => !prev)}
                >
                    <RefreshCcw size={13} strokeWidth={2.5} className={cn(isUpdateData && 'animate-spin')} />
                    <p className='text-xs font-medium'>Update</p>
                </div>

                <LeadsFilters />

                <div className={cn(chipClass, 'text-neutral-700 dark:text-neutral-300')}>
                    <Grid2X2 size={13} strokeWidth={2} />
                    <p className='text-xs font-medium'>Columns</p>
                    <ChevronDown size={12} strokeWidth={2.5} />
                </div>
            </div>

            <div className='flex items-center gap-2.5'>
                <PrimaryButton className='text-xs rounded-lg font-medium h-9 min-h-9' childBtnStyleClass='px-3 rounded-lg py-0'>
                    <Plus size={13} strokeWidth={2.5} />
                    Add New
                </PrimaryButton>

                <PrimaryButton variant='outline' className='text-xs rounded-lg font-medium h-9 min-h-9' childBtnStyleClass='px-3 rounded-lg py-0'>
                    <Upload size={13} strokeWidth={2} />
                    Import / Export
                </PrimaryButton>

                <div className={cn(chipClass, 'text-neutral-700 dark:text-neutral-300')}>
                    <Package size={13} strokeWidth={2} />
                    <p className='text-xs font-medium'>Bulk Action</p>
                    <ChevronDown size={12} strokeWidth={2.5} />
                </div>
            </div>
        </div>
    )
}
