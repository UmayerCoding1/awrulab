'use client'

import React from 'react'
import {
    User,
    Mail,
    Phone,
    Building2,
    Camera,
    Upload,
    Image as ImageIcon,
    Trash2,
    Globe,
    Tag,
    MessageSquare,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { LeadFormInput } from './add-leads'

interface ContactTabProps {
    formData: LeadFormInput
    errors: { name?: string; email?: string }
    handleChange: (field: keyof LeadFormInput, value: any) => void
}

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

export const BasicInformation = ({
    formData,
    errors,
    handleChange,

}: ContactTabProps) => {
    return (
        <div className="w-fll bg-white shadow rounded-lg border border-neutral-200  px-6 py-4 space-y-4">
            <div className='flex items-start gap-2 sm:gap-3  px-2 py-1'>
                <User
                    onClick={() => window.history.back()}
                    className='w-5 h-5 mt-1' />
                <div>
                    <h2 className='text-sm sm:text-[10px] font-bold text-neutral-900 dark:text-white truncate'>
                        Basic Information
                    </h2>
                    <p className='text-sm  font-medium text-neutral-500'>Tell us about your lead's details</p>
                </div>
            </div>

            <div className="space-y-4 animate-in fade-in-50 duration-150">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                placeholder="e.g. Sarah Jenkins"
                                className={cn(
                                    'w-full pl-9 pr-3 py-2 text-xs rounded-lg border bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none transition-colors',
                                    errors.name
                                        ? 'border-red-500 focus:border-red-500'
                                        : 'border-neutral-200 dark:border-neutral-800 focus:border-primary'
                                )}
                            />
                        </div>
                        {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Email Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                placeholder="sarah@company.com"
                                className={cn(
                                    'w-full pl-9 pr-3 py-2 text-xs rounded-lg border bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none transition-colors',
                                    errors.email
                                        ? 'border-red-500 focus:border-red-500'
                                        : 'border-neutral-200 dark:border-neutral-800 focus:border-primary'
                                )}
                            />
                        </div>
                        {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Phone Number
                        </label>
                        <div className="relative">
                            <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="text"
                                value={formData.phone}
                                onChange={(e) => handleChange('phone', e.target.value)}
                                placeholder="+1 415 555 2671"
                                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Company / Organization
                        </label>
                        <div className="relative">
                            <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="text"
                                value={formData.company}
                                onChange={(e) => handleChange('company', e.target.value)}
                                placeholder="Acme Corp"
                                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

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
                </div>
            </div>

            <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                    Message
                </label>
                <div className="relative">
                    <MessageSquare size={14} className="absolute left-3 top-3 text-neutral-400" />
                    <textarea
                        rows={6}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Summary of project requirements, team size, timeline, or scope..."
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors resize-none"
                    />
                </div>
            </div>
        </div>
    )
}
