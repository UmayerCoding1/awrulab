'use client'

import React, { useState } from 'react'
import { ChevronLeft, Plus, Search, Settings } from 'lucide-react'
import Image from 'next/image'
import { PrimaryButton } from '@/components/primary-button'
import { Lead } from '@/lib/lead-mock-data'
import LeadSearch, { SearchBy } from './lead-search'

interface LeadsHeaderProps {
    favoriteLeads: Lead[];
    showModalFn?: (show: boolean) => void;
    onSearch: (data: {
        search: string;
        searchBy: SearchBy[];
    }) => void;
}



const avatarList = [
    '/assets/avatar/avatar1.webp',
    '/assets/avatar/avatar2.webp',
    '/assets/avatar/avatar3.webp',
]




export function LeadsHeader({  favoriteLeads, showModalFn,onSearch }: LeadsHeaderProps) {




    return (
        <div className='border-b px-3 sm:px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 bg-white dark:bg-neutral-900'>
            <div className='flex items-center gap-2 sm:gap-3'>
                <ChevronLeft className='w-5 h-5 text-neutral-400 dark:text-neutral-500 cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors shrink-0' />

                <h2 className='text-sm sm:text-base font-semibold text-neutral-900 dark:text-white truncate'>
                    Business partner CRM
                </h2>
            </div>

            <div className='flex items-center gap-2 sm:gap-3 w-full sm:w-auto'>
                <LeadSearch onSearch={onSearch} />

                <div className='hidden md:flex items-center cursor-pointer shrink-0'>
                    {favoriteLeads.slice(0, 4).map((lead: Lead, index) => (
                        <div
                            key={lead.id}
                            className={index !== 0 ? '-ml-2.5' : ''}
                        >
                            <Image
                                src={lead.avatar || ''}
                                alt={`Avatar ${index + 1}`}
                                width={100}
                                height={100}
                                className='w-7 h-7 rounded-full object-cover  dark:border-neutral-900 border-[1px] border-blue-300'
                            />
                        </div>
                    ))}

                    {favoriteLeads.length > 4 && (
                        <div className='w-7 h-7 border border-neutral-200 dark:border-neutral-800 rounded-full -ml-2.5 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-semibold text-neutral-600 dark:text-neutral-400'>
                            +{favoriteLeads.length - 4}
                        </div>
                    )}
                </div>

                <PrimaryButton
                    className='text-xs rounded-lg font-medium h-9 min-h-9 shrink-0 whitespace-nowrap'
                    childBtnStyleClass='px-2.5 sm:px-3 rounded-lg py-0'
                    onClick={() => showModalFn?.(true)}
                >
                    <Plus size={13} strokeWidth={2.5} />
                    <span>Add Lead</span>
                </PrimaryButton>
            </div>
        </div>
    )
}