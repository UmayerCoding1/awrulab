'use client'

import React, { useEffect, useState } from 'react'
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
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { getSourceBadge } from './lead-badge'

interface ContactTabProps {
    formData: LeadFormInput
    errors: { name?: string; email?: string }
    handleChange: (field: keyof LeadFormInput, value: any) => void
}

const localServiceOptions = [

    { label: "Web Application", value: "web-application" },
    { label: "AI Agent", value: "ai-agent" },
    { label: "Automation", value: "automation" },
    { label: "E-commerce", value: "e-commerce" },
    { label: "Web Development", value: "web-development" },
    { label: "Custom Dashboard", value: "custom-dashboard" },
    { label: "API Integration", value: "api-integration" },
    { label: "AI Assistant", value: "ai-assistant" },
    { label: "Mobile App", value: "mobile-app" },
    { label: "SaaS Development", value: "saas-development" },
]

const localSourceOptions = [
    { label: "LinkedIn", value: "linkedin" },
    { label: "Website", value: "website" },
    { label: "Referral", value: "referral" },
    { label: "Direct", value: "direct" },
    { label: "Google Map", value: "google-map" },
    { label: "Facebook", value: "facebook" },
    { label: "X", value: "x" },
    { label: "Conference", value: "conference" },
]

export const BasicInformation = ({
    formData,
    errors,
    handleChange,

}: ContactTabProps) => {
    const [serviceOptions, setServiceOptions] = useState(localServiceOptions);
    const [sourceOptions, setSourceOptions] = useState(localSourceOptions);

const [selectedSource, setSelectedSource] = useState<string | undefined>(formData.source?.toLowerCase());


    useEffect(() => {
        const storedServiceOptions = localStorage.getItem('serviceOptions');
        const storedSourceOptions = localStorage.getItem('sourceOptions');
        if (!storedServiceOptions) {
            localStorage.setItem('serviceOptions', JSON.stringify(localServiceOptions));
        }
        if (!storedSourceOptions) {
            localStorage.setItem('sourceOptions', JSON.stringify(localSourceOptions));
        }
    })

    useEffect(() => {
        const storedServiceOptions = localStorage.getItem('serviceOptions');
        const storedSourceOptions = localStorage.getItem('sourceOptions');



        if (storedServiceOptions) {
            try {
                const parsedServiceOptions = JSON.parse(storedServiceOptions)

                if (Array.isArray(parsedServiceOptions)) {
                    setServiceOptions(parsedServiceOptions)
                }
            } catch {
                setServiceOptions(localServiceOptions)
            }
        }
        if (storedSourceOptions) {
            try {
                const parsedSourceOptions = JSON.parse(storedSourceOptions)

                if (Array.isArray(parsedSourceOptions)) {
                    setSourceOptions(parsedSourceOptions)
                }
            } catch {
                setSourceOptions(localSourceOptions)
            }
        }
    }, []);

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
                            Company / Organization <span className="text-red-500">*</span>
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
                            Service <span className="text-red-500">*</span>
                        </label>
                        <div className="relative flex items-center border px-2 rounded-lg">
                            <Tag
                                size={14}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 z-10 pointer-events-none"
                            />
                            <Select items={serviceOptions} value={formData.service} onValueChange={(value) => handleChange('service', value)}>
                                <SelectTrigger className={'border-none shadow-none w-full pl-9'}>
                                    <SelectValue placeholder={'Select a service'} />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectGroup>
                                        {serviceOptions.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>

                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Lead Source <span className="text-red-500">*</span>
                        </label>
                        <div className="relative flex items-center border px-2 rounded-lg">
                            {!selectedSource && <Globe
                                size={14}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 z-10 pointer-events-none"
                            />}
                            <Select
                                items={sourceOptions}
                                value={selectedSource}
                                onValueChange={(value) => {
                                    console.log('value')
                                    setSelectedSource(value ?? selectedSource);
                                    handleChange('source', value ?? selectedSource);
                                }}
                            >
                                <SelectTrigger className={cn(
                                    'border-none shadow-none w-full',
                                    !selectedSource && 'pl-9'
                                )}>
                                    {selectedSource ? (
                                        getSourceBadge(
                                            sourceOptions.find(
                                                (item) => item.value === selectedSource
                                            )?.label || ''
                                        )
                                    ) : (
                                        <SelectValue placeholder='Select a source' />
                                    )}
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectGroup>
                                        {sourceOptions.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {getSourceBadge(item.label, false)} {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>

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
