'use client'
import { cn } from '@/lib/utils';
import { RefreshCcw } from 'lucide-react'
import React, { useState } from 'react'
import { LeadsFilters } from './leads-filters';

export const LeadsFiltersAndActions = () => {
    const [isUpdateData, setIsUpdateData] = useState(false);
    return (
        <div className='border-b px-4 py-2 w-full flex items-center justify-between'>
            <div className='flex items-center gap-4'>
                <div className={cn(
                    'flex items-center gap-2 border px-3 py-2 rounded-md bg-white dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700 cursor-pointer hover:bg-neutral-100 hover:dark:bg-neutral-600',
                    isUpdateData ? 'text-black dark:text-white' : 'text-neutral-500 dark:text-neutral-400 '
                )}>
                    <RefreshCcw size={12} strokeWidth={2.5} className={cn(isUpdateData && 'animate-spin')} />
                    <p className='text-sm font-medium'>Update</p>
                </div>

                <LeadsFilters />
            </div>
        </div>
    )
}
