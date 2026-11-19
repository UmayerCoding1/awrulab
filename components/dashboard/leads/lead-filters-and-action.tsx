'use client'
import { cn } from '@/lib/utils';
import { ChevronDown, Grid2X2, Package, Plus, RefreshCcw, SquareCheck, Upload } from 'lucide-react'
import React, { useState } from 'react'
import { LeadsFilters } from './leads-filters';
import { PrimaryButton } from '@/components/primary-button';
import useLeads from '@/hooks/useLeads';

interface LeadsFiltersAndActionsProps {
    showAddLeadsForm?: (shor: boolean) => void;
     onFiltersSearch: (data: {
            statuses: string[];
            priorities: string[];
            sources: string[];
            owners: string[];
            countries: string[];
            industries: string[];
            tags: string[];
            dateAdded: string;
            lastContacted: string;
            followUp: string;
            dateFrom: string;
            dateTo: string;
        }) => void;
}

const chipClass = 'shrink-0 flex items-center gap-1.5 sm:gap-2 border px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap text-xs font-medium'

export const LeadsFiltersAndActions = ({ showAddLeadsForm, onFiltersSearch }: LeadsFiltersAndActionsProps) => {
    const [isUpdateData, setIsUpdateData] = useState<boolean>(false);
    const [totalSelectedLeads, setTotalSelectedLeads] = useState<number | null>(0);
    const {refetch} = useLeads();
    return (
        <div className='border-b px-3 sm:px-4 py-2 sm:py-2.5 w-full flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-2 overflow-x-auto scrollbar-none bg-white dark:bg-neutral-900 select-none'>
            <div className='flex items-center gap-1.5 sm:gap-2 shrink-0'>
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
                        <span>{totalSelectedLeads}</span>
                    )}
                    <p>Selected</p>
                </div>

                <div
                    className={cn(
                        chipClass,
                        isUpdateData
                            ? 'text-neutral-900 dark:text-white'
                            : 'text-neutral-500 dark:text-neutral-400'
                    )}
                    onClick={() => {
                        refetch();
                        setIsUpdateData((prev) => !prev)
                    }}
                >
                    <RefreshCcw size={13} strokeWidth={2.5} className={cn(isUpdateData && 'animate-spin')} />
                    <p>Update</p>
                </div>

                <LeadsFilters onFiltersSearch={onFiltersSearch} />

                <div className={cn(chipClass, 'text-neutral-700 dark:text-neutral-300')}>
                    <Grid2X2 size={13} strokeWidth={2} />
                    <p>Columns</p>
                    <ChevronDown size={12} strokeWidth={2.5} />
                </div>
            </div>

            <div className='flex items-center gap-1.5 sm:gap-2.5 shrink-0'>
                <PrimaryButton
                    className='text-xs rounded-lg font-medium h-8 sm:h-9 min-h-8 sm:min-h-9 shrink-0 whitespace-nowrap'
                    childBtnStyleClass='px-2.5 sm:px-3 rounded-lg py-0'
                    onClick={() => showAddLeadsForm?.(true)}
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
