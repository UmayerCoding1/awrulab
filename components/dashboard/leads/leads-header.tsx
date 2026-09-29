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

interface LeadsHeaderProps {
    onAddLead: () => void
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


export function LeadsHeader({ onAddLead }: LeadsHeaderProps) {
    const [searchValue, setSearchValue] = useState('')
    const [searchBy, setSearchBy] = useState<SearchBy[]>(['all'])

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
        <div className='border px-4 py-4 flex items-center justify-between bg-white dark:bg-neutral-800'>
            <div className='flex items-center gap-4'>
                <ChevronLeft className='w-6 h-6 text-neutral-500 mt-1 cursor-pointer' />

                <h2 className='text-xl font-semibold'>
                    Business partner CRM
                </h2>
            </div>

            <div className='flex items-center gap-5'>
                <div className='flex items-center border rounded-full px-2 h-10 gap-2 focus-within:border-primary'>
                    <Search
                        size={13}
                        className='text-neutral-500 shrink-0'
                    />

                    <input
                        type='search'
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className='h-8 w-72 outline-none font-medium placeholder:font-medium text-base placeholder:text-sm'
                        placeholder={`Search by ${selectedLabels === 'All' ? 'Name, Email, Company, Country' : selectedLabels}`}
                    />

                    <DropdownMenu>
                        <DropdownMenuTrigger >
                            <button
                                type='button'
                                className='outline-none cursor-pointer'
                            >
                                <Settings
                                    size={13}
                                    className='text-neutral-500'
                                />
                            </button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            className='w-40'
                            align='start'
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

                <div className='flex items-center cursor-pointer'>
                    {avatarList.map((avatar, index) => (
                        <div
                            key={avatar}
                            className={index !== 0 ? '-ml-4' : ''}
                        >
                            <Image
                                src={avatar}
                                alt={`Avatar ${index + 1}`}
                                width={100}
                                height={100}
                                className='w-8 h-8 rounded-full object-cover border-2 border-white dark:border-neutral-700'
                            />
                        </div>
                    ))}

                    <div className='w-8 h-8 border rounded-full -ml-4 bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-xs font-semibold'>
                        +4
                    </div>
                </div>

                <button
                    type='button'
                    onClick={onAddLead}
                    className='flex items-center gap-1.5 border px-2 py-1 border-neutral-300 rounded-lg hover:bg-neutral-100 cursor-pointer'
                >
                    <Plus size={13} />

                    <span className='text-sm font-medium px-1'>
                        Add
                    </span>
                </button>
            </div>
        </div>
    )
}