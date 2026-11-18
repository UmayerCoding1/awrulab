'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
    ChevronDown,
    ChevronRight,
    ListFilter,
    Plus,
    RefreshCcw,
    Search,
    X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { LeadStatus, LeadPriority } from '@/lib/lead-mock-data'
import { getStatusConfig } from './lead-badge'
import { countryItems, dateAddedOptions, followUpItems, industryItems, lastContactedOptions, navItems, ownerItems, priorityItems, sourceItems, statusItems, tagItems } from '@/moke-data/filter-data'



function toggleItem<T>(arr: T[], val: T): T[] {
    return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]
}


function SectionHeader({ label, count }: { label: string; count: number }) {
    return (
        <div className='flex items-center justify-between mb-3'>
            <p className='text-xs font-semibold text-neutral-700 dark:text-neutral-300'>{label}</p>
            <span className='text-[10px] font-medium text-neutral-400 dark:text-neutral-500 flex items-center gap-0.5 cursor-pointer hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors'>
                {count > 0 ? <span className='text-primary'>{count} selected</span> : 'All'}
                <ChevronRight size={10} />
            </span>
        </div>
    )
}

function CheckboxRow({
    checked,
    onChange,
    children,
}: {
    checked: boolean
    onChange: () => void
    children: React.ReactNode
}) {
    return (
        <label
            className={cn(
                'flex items-center gap-2.5 px-2 py-1.5 rounded-md cursor-pointer transition-colors select-none',
                checked
                    ? 'bg-neutral-50 dark:bg-neutral-800'
                    : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
            )}
        >
            <input
                type='checkbox'
                checked={checked}
                onChange={onChange}
                className='w-3.5 h-3.5 rounded border-neutral-300 dark:border-neutral-600 accent-neutral-900 dark:accent-white cursor-pointer shrink-0'
            />
            {children}
        </label>
    )
}

function RadioRow({
    name,
    checked,
    onChange,
    children,
}: {
    name: string
    checked: boolean
    onChange: () => void
    children: React.ReactNode
}) {
    return (
        <label
            className={cn(
                'flex items-center gap-2.5 px-2 py-1.5 rounded-md cursor-pointer transition-colors select-none',
                checked
                    ? 'bg-neutral-50 dark:bg-neutral-800'
                    : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
            )}
        >
            <input
                type='radio'
                name={name}
                checked={checked}
                onChange={onChange}
                className='w-3.5 h-3.5 border-neutral-300 dark:border-neutral-600 accent-neutral-900 dark:accent-white cursor-pointer shrink-0'
            />
            {children}
        </label>
    )
}

function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
    return (
        <div className='flex items-center border border-neutral-200 dark:border-neutral-800 rounded-lg px-2.5 py-1.5 gap-1.5 mb-2.5'>
            <Search size={11} className='text-neutral-400 shrink-0' />
            <input
                type='text'
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className='flex-1 text-xs outline-none bg-transparent text-neutral-700 dark:text-neutral-300 placeholder:text-neutral-400'
            />
        </div>
    )
}

export function LeadsFilters() {
    const [showFilterModal, setShowFilterModal] = useState<boolean>(false)
    const [activeNav, setActiveNav] = useState<string>('all')
    const modalRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
                setShowFilterModal(false)
            }
        }
        if (showFilterModal) {
            document.addEventListener('mousedown', handleClickOutside)
        }
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [showFilterModal])

    const [selectedStatuses, setSelectedStatuses] = useState<LeadStatus[]>([])
    const [selectedPriorities, setSelectedPriorities] = useState<LeadPriority[]>([])
    const [selectedSources, setSelectedSources] = useState<string[]>([])
    const [selectedOwners, setSelectedOwners] = useState<string[]>([])
    const [selectedCountries, setSelectedCountries] = useState<string[]>([])
    const [selectedIndustries, setSelectedIndustries] = useState<string[]>([])
    const [selectedTags, setSelectedTags] = useState<string[]>([])
    const [dateAdded, setDateAdded] = useState<string>('')
    const [lastContacted, setLastContacted] = useState<string>('')
    const [followUp, setFollowUp] = useState<string>('')
    const [dateFrom, setDateFrom] = useState<string>('')
    const [dateTo, setDateTo] = useState<string>('')

    const [ownerSearch, setOwnerSearch] = useState('')
    const [countrySearch, setCountrySearch] = useState('')
    const [industrySearch, setIndustrySearch] = useState('')
    const [tagSearch, setTagSearch] = useState('')

    const navCounts: Record<string, number> = {
        status: selectedStatuses.length,
        priority: selectedPriorities.length,
        source: selectedSources.length,
        owner: selectedOwners.length,
        country: selectedCountries.length,
        industry: selectedIndustries.length,
        tags: selectedTags.length,
        dateAdded: dateAdded ? 1 : 0,
        lastContacted: lastContacted ? 1 : 0,
        followUp: followUp ? 1 : 0,
    }
    const totalFilters = Object.values(navCounts).reduce((s, n) => s + n, 0)
    navCounts['all'] = totalFilters

    const handleReset = () => {
        setSelectedStatuses([])
        setSelectedPriorities([])
        setSelectedSources([])
        setSelectedOwners([])
        setSelectedCountries([])
        setSelectedIndustries([])
        setSelectedTags([])
        setDateAdded('')
        setLastContacted('')
        setFollowUp('')
        setDateFrom('')
        setDateTo('')
    }

    const filteredOwners = ownerItems.filter((o) => o.label.toLowerCase().includes(ownerSearch.toLowerCase()))
    const filteredCountries = countryItems.filter((c) => c.toLowerCase().includes(countrySearch.toLowerCase()))
    const filteredIndustries = industryItems.filter((i) => i.toLowerCase().includes(industrySearch.toLowerCase()))
    const filteredTags = tagItems.filter((t) => t.label.toLowerCase().includes(tagSearch.toLowerCase()))

    return (
        <div>
            <div
                onClick={() => setShowFilterModal(!showFilterModal)}
                className='shrink-0 x-99 flex items-center gap-1.5 sm:gap-2 border px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-neutral-700 dark:text-neutral-300 whitespace-nowrap text-xs font-medium'
            >
                <ListFilter size={13} strokeWidth={2.5} />
                <p>Filter</p>
                {totalFilters > 0 && (
                    <span className='rounded-full w-4 h-4 font-medium bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] text-neutral-900 dark:text-white'>
                        {totalFilters}
                    </span>
                )}
                <ChevronDown size={12} strokeWidth={2.5} />
            </div>

            {showFilterModal && (
                <div className="fixed top-0 left-0 w-full h-screen z-[999] flex items-center justify-center bg-white/20 dark:bg-black/50 backdrop-blur-[3px] p-2 sm:p-4">
                    <div className="w-full max-w-6xl max-h-[92vh] flex flex-col">
                        <div ref={modalRef} className="h-[88vh] max-h-[700px] w-full rounded-xl bg-white dark:bg-neutral-900 shadow-xl border border-neutral-300 dark:border-neutral-700 flex flex-col overflow-hidden">

                            <div className='border-b border-neutral-100 dark:border-neutral-800 px-4 sm:px-5 py-3 flex items-center justify-between shrink-0'>
                                <div>
                                    <div className='flex items-center gap-2'>
                                        <ListFilter size={13} strokeWidth={2.5} className='text-neutral-500 dark:text-neutral-400' />
                                        <p className='text-lg sm:text-xl font-semibold text-neutral-900 dark:text-white'>Filters</p>
                                    </div>
                                    <p className='text-xs text-neutral-500 dark:text-neutral-400 mt-0.5'>Find right leads with advance filter</p>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <button
                                        type='button'
                                        className='inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors'
                                    >
                                        <Plus size={12} strokeWidth={2.5} />
                                        <span>Add New</span>
                                    </button>
                                    <button
                                        type='button'
                                        onClick={() => setShowFilterModal(false)}
                                        className='p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-neutral-400 dark:text-neutral-500'
                                    >
                                        <X size={15} />
                                    </button>
                                </div>
                            </div>

                            <div className='flex flex-1 min-h-0 overflow-hidden'>

                                <div className='w-36 sm:w-52 shrink-0 border-r border-neutral-100 dark:border-neutral-800 overflow-y-auto py-1.5'>
                                    {navItems.map(({ key, label, Icon }) => (
                                        <button
                                            key={key}
                                            type='button'
                                            onClick={() => setActiveNav(key)}
                                            className={cn(
                                                'w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors rounded-none',
                                                activeNav === key
                                                    ? 'bg-primary/10 text-primary'
                                                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                                            )}
                                        >
                                            <Icon size={13} strokeWidth={2} className='shrink-0' />
                                            <span className='text-xs font-medium flex-1'>{label}</span>
                                            {navCounts[key] > 0 && (
                                                <span
                                                    className={cn(
                                                        'rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-semibold',
                                                        activeNav === key
                                                            ? 'bg-primary text-white'
                                                            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                                                    )}
                                                >
                                                    {navCounts[key]}
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>

                                <div className='flex-1 overflow-y-auto'>

                                    <div className='flex divide-x divide-neutral-100 dark:divide-neutral-800 border-b border-neutral-100 dark:border-neutral-800'>
                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Status' count={selectedStatuses.length} />
                                            <div className='flex flex-col gap-0.5'>
                                                {statusItems.map((item) => (
                                                    <CheckboxRow
                                                        key={item.value}
                                                        checked={selectedStatuses.includes(item.value)}
                                                        onChange={() => setSelectedStatuses((p) => toggleItem(p, item.value))}
                                                    >
                                                        <span className={cn('w-2 h-2 rounded-full shrink-0', item.dotClass)} />
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{item.label}</span>
                                                    </CheckboxRow>
                                                ))}
                                            </div>
                                        </div>

                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Priority' count={selectedPriorities.length} />
                                            <div className='flex flex-col gap-0.5'>
                                                {priorityItems.map((item) => (
                                                    <CheckboxRow
                                                        key={item.value}
                                                        checked={selectedPriorities.includes(item.value)}
                                                        onChange={() => setSelectedPriorities((p) => toggleItem(p, item.value))}
                                                    >
                                                        <span className={cn('w-2 h-2 rounded-full shrink-0', item.dotClass)} />
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{item.label}</span>
                                                    </CheckboxRow>
                                                ))}
                                            </div>
                                        </div>

                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Source' count={selectedSources.length} />
                                            <div className='flex flex-col gap-0.5'>
                                                {sourceItems.map(({ value, label, Icon }) => (
                                                    <CheckboxRow
                                                        key={value}
                                                        checked={selectedSources.includes(value)}
                                                        onChange={() => setSelectedSources((p) => toggleItem(p, value))}
                                                    >
                                                        <Icon size={12} className='text-neutral-400 dark:text-neutral-500 shrink-0' />
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{label}</span>
                                                    </CheckboxRow>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className='flex divide-x divide-neutral-100 dark:divide-neutral-800 border-b border-neutral-100 dark:border-neutral-800'>
                                        {/* <div className='flex-1 p-4'>
                                            <SectionHeader label='Owner' count={selectedOwners.length} />
                                            <SearchBox value={ownerSearch} onChange={setOwnerSearch} placeholder='Search owner...' />
                                            <div className='flex flex-col gap-0.5'>
                                                {filteredOwners.map((owner) => (
                                                    <CheckboxRow
                                                        key={owner.value}
                                                        checked={selectedOwners.includes(owner.value)}
                                                        onChange={() => setSelectedOwners((p) => toggleItem(p, owner.value))}
                                                    >
                                                        <span className={cn('w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0', owner.color)}>
                                                            {owner.initials}
                                                        </span>
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{owner.label}</span>
                                                    </CheckboxRow>
                                                ))}
                                            </div>
                                        </div> */}

                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Country' count={selectedCountries.length} />
                                            <SearchBox value={countrySearch} onChange={setCountrySearch} placeholder='Search country...' />
                                            <div className='flex flex-col gap-0.5'>
                                                {filteredCountries.map((country) => (
                                                    <CheckboxRow
                                                        key={country}
                                                        checked={selectedCountries.includes(country)}
                                                        onChange={() => setSelectedCountries((p) => toggleItem(p, country))}
                                                    >
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{country}</span>
                                                    </CheckboxRow>
                                                ))}
                                            </div>
                                        </div>

                                        {/* <div className='flex-1 p-4'>
                                            <SectionHeader label='Industry' count={selectedIndustries.length} />
                                            <SearchBox value={industrySearch} onChange={setIndustrySearch} placeholder='Search industry...' />
                                            <div className='flex flex-col gap-0.5'>
                                                {filteredIndustries.map((industry) => (
                                                    <CheckboxRow
                                                        key={industry}
                                                        checked={selectedIndustries.includes(industry)}
                                                        onChange={() => setSelectedIndustries((p) => toggleItem(p, industry))}
                                                    >
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{industry}</span>
                                                    </CheckboxRow>
                                                ))}
                                            </div>
                                        </div>

                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Tags' count={selectedTags.length} />
                                            <SearchBox value={tagSearch} onChange={setTagSearch} placeholder='Search tags...' />
                                            <div className='flex flex-col gap-0.5'>
                                                {filteredTags.map((tag) => (
                                                    <CheckboxRow
                                                        key={tag.value}
                                                        checked={selectedTags.includes(tag.value)}
                                                        onChange={() => setSelectedTags((p) => toggleItem(p, tag.value))}
                                                    >
                                                        <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold border', tag.className)}>
                                                            {tag.label}
                                                        </span>
                                                    </CheckboxRow>
                                                ))}
                                            </div>
                                        </div> */}

                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Date Added' count={dateAdded ? 1 : 0} />
                                            <div className='flex flex-col gap-0.5'>
                                                {dateAddedOptions.map((option) => (
                                                    <RadioRow
                                                        key={option}
                                                        name='dateAdded'
                                                        checked={dateAdded === option}
                                                        onChange={() => setDateAdded(option)}
                                                    >
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{option}</span>
                                                    </RadioRow>
                                                ))}
                                                {dateAdded === 'Custom range' && (
                                                    <div className='flex items-center gap-1.5 mt-2 px-2'>
                                                        <input
                                                            type='date'
                                                            value={dateFrom}
                                                            onChange={(e) => setDateFrom(e.target.value)}
                                                            className='flex-1 text-[10px] border border-neutral-200 dark:border-neutral-700 rounded-md px-2 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 outline-none'
                                                        />
                                                        <ChevronRight size={10} className='text-neutral-400 shrink-0' />
                                                        <input
                                                            type='date'
                                                            value={dateTo}
                                                            onChange={(e) => setDateTo(e.target.value)}
                                                            className='flex-1 text-[10px] border border-neutral-200 dark:border-neutral-700 rounded-md px-2 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 outline-none'
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className='flex-1'></div>
                                    </div>

                                    {/* <div className='flex divide-x divide-neutral-100 dark:divide-neutral-800'>


                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Last Contacted' count={lastContacted ? 1 : 0} />
                                            <div className='flex flex-col gap-0.5'>
                                                {lastContactedOptions.map((option) => (
                                                    <RadioRow
                                                        key={option}
                                                        name='lastContacted'
                                                        checked={lastContacted === option}
                                                        onChange={() => setLastContacted(option)}
                                                    >
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{option}</span>
                                                    </RadioRow>
                                                ))}
                                            </div>
                                        </div>

                                        <div className='flex-1 p-4'>
                                            <SectionHeader label='Follow-up' count={followUp ? 1 : 0} />
                                            <div className='flex flex-col gap-0.5'>
                                                {followUpItems.map((item) => (
                                                    <RadioRow
                                                        key={item.value}
                                                        name='followUp'
                                                        checked={followUp === item.value}
                                                        onChange={() => setFollowUp(item.value)}
                                                    >
                                                        <span className={cn('w-2 h-2 rounded-full shrink-0', item.dotClass)} />
                                                        <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>{item.label}</span>
                                                    </RadioRow>
                                                ))}
                                            </div>
                                        </div>
                                    </div> */}

                                </div>
                            </div>

                            <div className='flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800 px-5 py-3 shrink-0'>
                                <button
                                    type='button'
                                    onClick={handleReset}
                                    className='inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors'
                                >
                                    <RefreshCcw size={12} />
                                    Reset All
                                </button>
                                <div className='flex items-center gap-2'>
                                    <button
                                        type='button'
                                        onClick={() => setShowFilterModal(false)}
                                        className='text-xs font-medium px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors'
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type='button'
                                        onClick={() => setShowFilterModal(false)}
                                        className='inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors'
                                    >
                                        Apply Filters
                                        {totalFilters > 0 && (
                                            <span className='w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]'>
                                                {totalFilters}
                                            </span>
                                        )}
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
