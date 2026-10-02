'use client'

import React from 'react'
import {
    Tag,
    Globe,
    DollarSign,
    Star,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { LeadCurrency, LeadPriority, LeadStatus } from '@/lib/lead-mock-data'
import { LeadFormInput } from '../add-leads'

const serviceOptions = [
    'Web Application',
    'AI Agent',
    'Automation',
    'E-commerce',
    'Web Development',
    'Custom Dashboard',
    'API Integration',
    'AI Assistant',
    'Mobile App',
    'SaaS Development',
]

const sourceOptions = [
    'LinkedIn',
    'Website',
    'Referral',
    'Direct',
    'Google Map',
    'Facebook',
    'Twitter',
    'Conference',
]

const statusOptions: { label: string; value: LeadStatus }[] = [
    { label: 'New', value: 'NEW' },
    { label: 'Contacted', value: 'CONTACTED' },
    { label: 'Qualified', value: 'QUALIFIED' },
    { label: 'Proposal Sent', value: 'PROPOSAL_SENT' },
    { label: 'Negotiation', value: 'NEGOTIATION' },
    { label: 'Won', value: 'WON' },
    { label: 'Lost', value: 'LOST' },
]

const priorityOptions: { label: string; value: LeadPriority }[] = [
    { label: 'Low', value: 'LOW' },
    { label: 'Medium', value: 'MEDIUM' },
    { label: 'High', value: 'HIGH' },
]

interface DealTabProps {
    formData: LeadFormInput
    handleChange: (field: keyof LeadFormInput, value: any) => void
}

export const DealTab = ({ formData, handleChange }: DealTabProps) => {
    return (
        <div className="space-y-4 animate-in fade-in-50 duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Requested Service
                    </label>
                    <div className="relative">
                        <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <select
                            value={formData.service}
                            onChange={(e) => handleChange('service', e.target.value)}
                            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                        >
                            {serviceOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Lead Source
                    </label>
                    <div className="relative">
                        <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <select
                            value={formData.source}
                            onChange={(e) => handleChange('source', e.target.value)}
                            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                        >
                            {sourceOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Pipeline Stage
                    </label>
                    <select
                        value={formData.status}
                        onChange={(e) => handleChange('status', e.target.value as LeadStatus)}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                    >
                        {statusOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Priority Level
                    </label>
                    <select
                        value={formData.priority}
                        onChange={(e) => handleChange('priority', e.target.value as LeadPriority)}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                    >
                        {priorityOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-2">
                    <div className="flex-1">
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Estimated Budget
                        </label>
                        <div className="relative">
                            <DollarSign size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="number"
                                min="0"
                                value={formData.budget}
                                onChange={(e) => handleChange('budget', e.target.value)}
                                placeholder="18000"
                                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>
                    <div className="w-24">
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Currency
                        </label>
                        <select
                            value={formData.currency}
                            onChange={(e) => handleChange('currency', e.target.value as LeadCurrency)}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                        >
                            <option value="USD">USD</option>
                            <option value="BDT">BDT</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Assigned Agent
                    </label>
                    <input
                        type="text"
                        value={formData.assignedTo}
                        onChange={(e) => handleChange('assignedTo', e.target.value)}
                        placeholder="Awru"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                    />
                </div>
            </div>

            <div className="pt-2">
                <label className="flex items-center gap-2 p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={formData.isFavorite}
                        onChange={(e) => handleChange('isFavorite', e.target.checked)}
                        className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-900 dark:text-white">
                            <Star size={13} className={cn(formData.isFavorite ? 'fill-amber-400 text-amber-400' : 'text-neutral-400')} />
                            Pin as Favorite Lead
                        </span>
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500">
                            High-priority leads will be highlighted on top of the dashboard
                        </p>
                    </div>
                </label>
            </div>
        </div>
    )
}
