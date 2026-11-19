
'use client'

import React, { useEffect, useState } from 'react';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Search, Settings } from 'lucide-react'

export type SearchBy =
    | 'all'
    | 'name'
    | 'email'
    | 'company'
    | 'country'

interface LeadSearchProps {
    onSearch: (data: {
        search: string;
        searchBy: SearchBy[];
    }) => void;
}

const searchOptions: {
    label: string;
    value: SearchBy;
}[] = [
    { label: 'All', value: 'all' },
    { label: 'Name', value: 'name' },
    { label: 'Email', value: 'email' },
    { label: 'Company', value: 'company' },
    { label: 'Country', value: 'country' },
];

const LeadSearch = ({ onSearch }: LeadSearchProps) => {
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
            const withoutAll = prev.filter(
                (item) => item !== 'all'
            )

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

    // Debounced Search
   useEffect(() => {
    const timeout = setTimeout(() => {
        onSearch({
            search: searchValue.trim(),
            searchBy,
        })
    }, 400)

    return () => clearTimeout(timeout)
}, [searchValue, searchBy, onSearch])

  
return (
    <div
        className='flex-1 sm:flex-initial flex items-center border border-neutral-200 dark:border-neutral-800 rounded-lg px-2.5 sm:px-3 h-9 gap-2 bg-white dark:bg-neutral-900 focus-within:border-neutral-400 dark:focus-within:border-neutral-600 transition-colors min-w-0'
    >
        <Search
            size={13}
            className='text-neutral-400 dark:text-neutral-500 shrink-0'
        />

        <input
            type='text'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                }
            }}
            className='h-full w-full sm:w-48 md:w-56 outline-none text-xs font-medium text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 bg-transparent min-w-0'
            placeholder={`Search by ${searchBy.includes('all') ? 'name, email...' : selectedLabels}`}
        />

        <DropdownMenu>
            <DropdownMenuTrigger>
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
                            onCheckedChange={() => {
                                handleToggle(option.value)
                            }}
                        >
                            {option.label}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    </div>
)

}

export default LeadSearch
