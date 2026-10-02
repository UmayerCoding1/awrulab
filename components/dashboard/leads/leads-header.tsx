'use client'

import React, { useState } from 'react'
import { ChevronLeft, Plus, Search, Settings } from 'lucide-react'
import Image from 'next/image'

import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PrimaryButton } from '@/components/primary-button'
import { Lead } from '@/lib/lead-mock-data'

interface LeadsHeaderProps {
    onAddLead: () => void;
    favoriteLeads: Lead[];
    showModalFn?: (show: boolean) => void;
}

type SearchBy = 'all' | 'name' | 'email' | 'company' | 'country'

const avatarList = [
    '/assets/avatar/avatar1.webp',
    '/assets/avatar/avatar2.webp',
    '/assets/avatar/avatar3.webp',
]

const searchOptions: { label: string; value: SearchBy }[] = [
    { label: 'All', value: 'all' },
    { label: 'Name', value: 'name' },
    { label: 'Email', value: 'email' },
    { label: 'Company', value: 'company' },
    { label: 'Country', value: 'country' },
]


export function LeadsHeader({ onAddLead, favoriteLeads, showModalFn }: LeadsHeaderProps) {
    const [searchValue, setSearchValue] = useState('')
    const [searchBy, setSearchBy] = useState<SearchBy[]>(['all']);

    const selectedLabels = searchOptions
        .filter((option) => searchBy.includes(option.value))
        .map((option) => option.label)
        .join(', ')

    const handleToggle = (value: SearchBy) => {
        if (value === 'all') {
            setSearchBy(['all'])
            return
        }

        setSearchBy((prev) => {
            const withoutAll = prev.filter((item) => item !== 'all')
            const exists = withoutAll.includes(value)
            const updated = exists
                ? withoutAll.filter((item) => item !== value)
                : [...withoutAll, value]

            if (updated.length === 0 || updated.length === 4) {
                return ['all']
            }

            return updated
        })
    }

    return (
        <div className='border-b px-3 sm:px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 bg-white dark:bg-neutral-900'>
            <div className='flex items-center gap-2 sm:gap-3'>
                <ChevronLeft className='w-5 h-5 text-neutral-400 dark:text-neutral-500 cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors shrink-0' />

                <h2 className='text-sm sm:text-base font-semibold text-neutral-900 dark:text-white truncate'>
                    Business partner CRM
                </h2>
            </div>

            <div className='flex items-center gap-2 sm:gap-3 w-full sm:w-auto'>
                <div className='flex-1 sm:flex-initial flex items-center border border-neutral-200 dark:border-neutral-800 rounded-lg px-2.5 sm:px-3 h-9 gap-2 bg-white dark:bg-neutral-900 focus-within:border-neutral-400 dark:focus-within:border-neutral-600 transition-colors min-w-0'>
                    <Search
                        size={13}
                        className='text-neutral-400 dark:text-neutral-500 shrink-0'
                    />

                    <input
                        type='search'
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className='h-full w-full sm:w-48 md:w-56 outline-none text-xs font-medium text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 bg-transparent min-w-0'
                        placeholder={`Search by ${selectedLabels === 'All' ? 'name, email…' : selectedLabels}`}
                    />

                    <DropdownMenu>
                        <DropdownMenuTrigger >
                            <button
                                type='button'
                                className='outline-none cursor-pointer p-0.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors shrink-0'
                            >
                                <Settings
                                    size={13}
                                    className='text-neutral-400 dark:text-neutral-500'
                                />
                            </button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            className='w-40'
                            align='end'
                        >
                            <DropdownMenuGroup>
                                <DropdownMenuLabel>
                                    Search by
                                </DropdownMenuLabel>

                                {searchOptions.map((option) => (
                                    <DropdownMenuCheckboxItem
                                        key={option.value}
                                        checked={searchBy.includes(option.value)}
                                        onCheckedChange={() => handleToggle(option.value)}
                                    >
                                        {option.label}
                                    </DropdownMenuCheckboxItem>
                                ))}
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className='hidden md:flex items-center cursor-pointer shrink-0'>
                    {favoriteLeads.slice(0, 5).map((lead: Lead, index) => (
                        <div
                            key={lead.id}
                            className={index !== 0 ? '-ml-2.5' : ''}
                        >
                            <Image
                                src={lead.avatar || ''}
                                alt={`Avatar ${index + 1}`}
                                width={100}
                                height={100}
                                className='w-7 h-7 rounded-full object-cover border-2 border-white dark:border-neutral-900'
                            />
                        </div>
                    ))}

                    <div className='w-7 h-7 border border-neutral-200 dark:border-neutral-800 rounded-full -ml-2.5 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-semibold text-neutral-600 dark:text-neutral-400'>
                        +{(favoriteLeads.length - 5)}
                    </div>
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