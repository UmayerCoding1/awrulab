'use client'

import React, { useState, useRef } from 'react'
import {
    X,
    User,
    Mail,
    Phone,
    Building2,
    Globe,
    Tag,
    DollarSign,
    MapPin,
    Clock,
    Share2,
    FileText,
    MessageSquare,
    Calendar,
    Star,
    Sparkles,
    Check,
    Upload,
    Image as ImageIcon,
    Trash2,
    Camera,
    Briefcase,
    ChevronRight,
    ArrowRight,
    ArrowLeft,
} from 'lucide-react'
import { Lead, LeadCurrency, LeadPriority, LeadStatus } from '@/lib/lead-mock-data'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/primary-button'
import { cn } from '@/lib/utils'

export interface AddLeadsProps {
    showModalFn?: () => void;
    onAddLead?: (lead: Lead) => void;
}

export interface LeadFormInput {
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    country?: string;
    address?: string;
    city?: string;
    zipcode?: number | string;
    timezone?: string;
    company?: string;
    source?: string;
    service?: string;
    status?: LeadStatus;
    priority?: LeadPriority;
    budget?: number | string;
    currency?: LeadCurrency;
    message?: string;
    notes?: string;
    longitude?: number | string;
    latitude?: number | string;
    assignedTo?: string;
    isFavorite?: boolean;
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkden?: string;
    metaDescription?: string;
    lastContactedAt?: string | null;
    nextFollowUpAt?: string | null;
}

type TabType = 'contact' | 'deal' | 'location' | 'social' | 'notes'

interface TabItem {
    id: TabType;
    label: string;
    description: string;
    icon: React.ElementType;
}

const tabs: TabItem[] = [
    {
        id: 'contact',
        label: 'Contact & Profile',
        description: 'Name, email, phone & avatar',
        icon: User,
    },
    {
        id: 'deal',
        label: 'Deal & Pipeline',
        description: 'Service, stage, priority & budget',
        icon: Briefcase,
    },
    {
        id: 'location',
        label: 'Location & Time',
        description: 'Address, city, country & timezone',
        icon: MapPin,
    },
    {
        id: 'social',
        label: 'Social Profiles',
        description: 'LinkedIn, Twitter, Facebook',
        icon: Share2,
    },
    {
        id: 'notes',
        label: 'Notes & Follow-up',
        description: 'Requirements, remarks & schedule',
        icon: MessageSquare,
    },
]

const defaultAvatarPresets = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
]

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

const timezoneOptions = [
    'Asia/Dhaka',
    'America/New_York',
    'America/Chicago',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Berlin',
    'Europe/Paris',
    'Asia/Dubai',
    'Asia/Kolkata',
    'Asia/Tokyo',
    'Asia/Singapore',
    'Australia/Sydney',
]

const initialFormData: LeadFormInput = {
    name: '',
    email: '',
    phone: '',
    avatar: defaultAvatarPresets[0],
    country: '',
    address: '',
    city: '',
    zipcode: '',
    timezone: 'Asia/Dhaka',
    company: '',
    source: 'LinkedIn',
    service: 'Web Application',
    status: 'NEW',
    priority: 'MEDIUM',
    budget: '',
    currency: 'USD',
    message: '',
    notes: '',
    longitude: '',
    latitude: '',
    assignedTo: 'Awru',
    isFavorite: false,
    facebook: '',
    instagram: '',
    twitter: '',
    linkden: '',
    metaDescription: '',
    lastContactedAt: null,
    nextFollowUpAt: null,
}

export const AddLeads = ({ showModalFn, onAddLead }: AddLeadsProps) => {
    const [formData, setFormData] = useState<LeadFormInput>(initialFormData)
    const [activeTab, setActiveTab] = useState<TabType>('contact')
    const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isDragging, setIsDragging] = useState(false)
    const [avatarInputMode, setAvatarInputMode] = useState<'upload' | 'preset' | 'url'>('upload')
    const fileInputRef = useRef<HTMLInputElement>(null)

    const currentTabIndex = tabs.findIndex((t) => t.id === activeTab)

    const handleChange = (field: keyof LeadFormInput, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
        if (errors[field as keyof typeof errors]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }))
        }
    }

    const handleFile = (file: File) => {
        if (!file || !file.type.startsWith('image/')) return
        const reader = new FileReader()
        reader.onload = (e) => {
            const result = e.target?.result as string
            if (result) {
                handleChange('avatar', result)
            }
        }
        reader.readAsDataURL(file)
    }

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            handleFile(file)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const file = e.dataTransfer.files?.[0]
        if (file) {
            handleFile(file)
        }
    }

    const handleNextTab = () => {
        if (currentTabIndex < tabs.length - 1) {
            setActiveTab(tabs[currentTabIndex + 1].id)
        }
    }

    const handlePrevTab = () => {
        if (currentTabIndex > 0) {
            setActiveTab(tabs[currentTabIndex - 1].id)
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const newErrors: { name?: string; email?: string } = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!formData.email.includes('@')) {
            newErrors.email = 'Please enter a valid email'
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            setActiveTab('contact')
            return
        }

        const now = new Date().toISOString()
        const newLead: Lead = {
            id: `lead-${Date.now().toString().slice(-4)}`,
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone?.trim() || '+1 555 000 0000',
            avatar: formData.avatar || defaultAvatarPresets[0],
            country: formData.country?.trim() || 'United States',
            address: formData.address?.trim() || '',
            city: formData.city?.trim() || '',
            zipcode: Number(formData.zipcode) || 0,
            timezone: formData.timezone || 'UTC',
            company: formData.company?.trim() || 'Independent',
            source: formData.source || 'Website',
            service: formData.service || 'Web Application',
            status: formData.status || 'NEW',
            priority: formData.priority || 'MEDIUM',
            budget: Number(formData.budget) || 0,
            currency: formData.currency || 'USD',
            message: formData.message?.trim() || '',
            notes: formData.notes?.trim() || '',
            longitude: Number(formData.longitude) || 0,
            latitude: Number(formData.latitude) || 0,
            assignedTo: formData.assignedTo?.trim() || 'Awru',
            isFavorite: Boolean(formData.isFavorite),
            socileLinks: {
                facebook: formData.facebook?.trim() || '',
                instagram: formData.instagram?.trim() || '',
                twitter: formData.twitter?.trim() || '',
                linkden: formData.linkden?.trim() || '',
            },
            metaDescription: formData.metaDescription?.trim() || `${formData.name} from ${formData.company || 'New Lead'}`,
            lastContactedAt: formData.lastContactedAt || null,
            nextFollowUpAt: formData.nextFollowUpAt || null,
            createdAt: now,
            updatedAt: now,
        }

        if (onAddLead) {
            onAddLead(newLead)
        }

        setIsSubmitted(true)
        setTimeout(() => {
            setIsSubmitted(false)
            setFormData(initialFormData)
            showModalFn?.()
        }, 500)
    }

    const resetForm = () => {
        setFormData(initialFormData)
        setErrors({})
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div
                className="fixed inset-0"
                onClick={() => showModalFn?.()}
            />

            <div className="relative w-full max-w-4xl h-[620px] max-h-[92vh] bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden flex flex-col z-10 animate-in zoom-in-95 duration-200">
                <div className="px-5 py-3.5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between bg-white dark:bg-neutral-900 shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary">
                            <Sparkles size={16} />
                        </div>
                        <div>
                            <h2 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white leading-tight">
                                Create New Lead
                            </h2>
                            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                                Register lead details and requirements into your CRM pipeline
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
                            Step {currentTabIndex + 1} of {tabs.length}
                        </span>
                        <Button
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => showModalFn?.()}
                            className="rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                        >
                            <X size={16} />
                        </Button>
                    </div>
                </div>

                <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
                    <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/40 p-3 flex flex-col justify-between shrink-0 overflow-y-auto">
                        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-1 md:pb-0 scrollbar-none">
                            {tabs.map((tab, idx) => {
                                const IconComponent = tab.icon
                                const isActive = activeTab === tab.id
                                const isPast = idx < currentTabIndex

                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={cn(
                                            'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all shrink-0 md:shrink select-none',
                                            isActive
                                                ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs border border-neutral-200 dark:border-neutral-700'
                                                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50'
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                                                isActive
                                                    ? 'bg-primary text-white shadow-xs'
                                                    : isPast
                                                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                                        : 'bg-neutral-200/70 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400'
                                            )}
                                        >
                                            {isPast ? <Check size={13} strokeWidth={2.5} /> : <IconComponent size={13} />}
                                        </div>

                                        <div className="min-w-0 flex-1 hidden md:block">
                                            <p className="text-xs font-semibold truncate leading-tight">
                                                {tab.label}
                                            </p>
                                            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 truncate leading-normal">
                                                {tab.description}
                                            </p>
                                        </div>

                                        {isActive && (
                                            <ChevronRight size={13} className="text-neutral-400 hidden md:block shrink-0" />
                                        )}
                                    </button>
                                )
                            })}
                        </nav>

                        <div className="hidden md:block mt-3 p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 shadow-xs">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-700 shrink-0 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                                    {formData.avatar ? (
                                        <img src={formData.avatar} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={16} className="text-neutral-400" />
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-neutral-900 dark:text-white truncate">
                                        {formData.name || 'New Prospect'}
                                    </p>
                                    <p className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate">
                                        {formData.company || 'Company name'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-neutral-100 dark:border-neutral-800">
                                <span className="text-neutral-500">Stage: <strong className="text-neutral-800 dark:text-neutral-200">{formData.status}</strong></span>
                                <span className="text-neutral-500">Budget: <strong className="text-neutral-800 dark:text-neutral-200">{formData.budget ? `${formData.budget} ${formData.currency}` : '—'}</strong></span>
                            </div>
                        </div>
                    </aside>

                    <form onSubmit={handleSubmit} className="flex-1 min-w-0 flex flex-col justify-between overflow-hidden">
                        <div className="flex-1 min-h-0 overflow-y-auto p-5 md:p-6 space-y-4">
                            {activeTab === 'contact' && (
                                <div className="space-y-4 animate-in fade-in-50 duration-150">
                                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/40 dark:bg-neutral-900/40">
                                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 mb-3">
                                            <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                                                <Camera size={14} className="text-primary" />
                                                Profile Picture
                                            </label>

                                            <div className="flex items-center gap-1 bg-neutral-200/60 dark:bg-neutral-800 p-0.5 rounded-lg text-[11px] font-medium">
                                                <button
                                                    type="button"
                                                    onClick={() => setAvatarInputMode('upload')}
                                                    className={cn(
                                                        'px-2.5 py-1 rounded-md transition-colors',
                                                        avatarInputMode === 'upload'
                                                            ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs'
                                                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                                                    )}
                                                >
                                                    Upload
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setAvatarInputMode('preset')}
                                                    className={cn(
                                                        'px-2.5 py-1 rounded-md transition-colors',
                                                        avatarInputMode === 'preset'
                                                            ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs'
                                                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                                                    )}
                                                >
                                                    Presets
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setAvatarInputMode('url')}
                                                    className={cn(
                                                        'px-2.5 py-1 rounded-md transition-colors',
                                                        avatarInputMode === 'url'
                                                            ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs'
                                                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                                                    )}
                                                >
                                                    URL
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex flex-col sm:flex-row items-center gap-3.5">
                                            <div className="relative group shrink-0">
                                                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/40 bg-neutral-200 dark:bg-neutral-800 shadow-sm flex items-center justify-center">
                                                    {formData.avatar ? (
                                                        <img
                                                            src={formData.avatar}
                                                            alt="Avatar Preview"
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <User size={24} className="text-neutral-400" />
                                                    )}
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity cursor-pointer"
                                                    title="Upload Photo"
                                                >
                                                    <Upload size={14} />
                                                </button>
                                            </div>

                                            <div className="flex-1 w-full min-w-0">
                                                {avatarInputMode === 'upload' && (
                                                    <div>
                                                        <input
                                                            ref={fileInputRef}
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={handleFileInputChange}
                                                            className="hidden"
                                                        />
                                                        <div
                                                            onDragOver={handleDragOver}
                                                            onDragLeave={handleDragLeave}
                                                            onDrop={handleDrop}
                                                            onClick={() => fileInputRef.current?.click()}
                                                            className={cn(
                                                                'border border-dashed rounded-xl p-2.5 text-center cursor-pointer transition-colors',
                                                                isDragging
                                                                    ? 'border-primary bg-primary/5 dark:bg-primary/10'
                                                                    : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900'
                                                            )}
                                                        >
                                                            <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                                                                <Upload size={13} className="text-primary" />
                                                                <span>Drop image here or browse files</span>
                                                            </div>
                                                            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-0.5">
                                                                PNG, JPG, WEBP up to 5MB
                                                            </p>
                                                        </div>
                                                    </div>
                                                )}

                                                {avatarInputMode === 'preset' && (
                                                    <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
                                                        {defaultAvatarPresets.map((preset, idx) => (
                                                            <button
                                                                key={idx}
                                                                type="button"
                                                                onClick={() => handleChange('avatar', preset)}
                                                                className={cn(
                                                                    'relative w-9 h-9 rounded-full overflow-hidden border-2 transition-transform shrink-0',
                                                                    formData.avatar === preset
                                                                        ? 'border-primary ring-2 ring-primary/20 scale-105'
                                                                        : 'border-transparent opacity-70 hover:opacity-100'
                                                                )}
                                                            >
                                                                <img
                                                                    src={preset}
                                                                    alt={`Preset ${idx + 1}`}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}

                                                {avatarInputMode === 'url' && (
                                                    <div className="relative">
                                                        <ImageIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                                        <input
                                                            type="url"
                                                            value={formData.avatar}
                                                            onChange={(e) => handleChange('avatar', e.target.value)}
                                                            placeholder="https://example.com/photo.jpg"
                                                            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {formData.avatar && (
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon-sm"
                                                    onClick={() => handleChange('avatar', defaultAvatarPresets[0])}
                                                    className="text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0"
                                                    title="Reset to default"
                                                >
                                                    <Trash2 size={13} />
                                                </Button>
                                            )}
                                        </div>
                                    </div>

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
                                    </div>
                                </div>
                            )}

                            {activeTab === 'deal' && (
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
                            )}

                            {activeTab === 'location' && (
                                <div className="space-y-3.5 animate-in fade-in-50 duration-150">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Country
                                            </label>
                                            <div className="relative">
                                                <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                                <input
                                                    type="text"
                                                    value={formData.country}
                                                    onChange={(e) => handleChange('country', e.target.value)}
                                                    placeholder="United States"
                                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                City
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.city}
                                                onChange={(e) => handleChange('city', e.target.value)}
                                                placeholder="San Francisco"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Street Address
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.address}
                                                onChange={(e) => handleChange('address', e.target.value)}
                                                placeholder="450 Mission St, Suite 1200"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Postal / Zip Code
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.zipcode}
                                                onChange={(e) => handleChange('zipcode', e.target.value)}
                                                placeholder="94105"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Timezone
                                            </label>
                                            <div className="relative">
                                                <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                                <select
                                                    value={formData.timezone}
                                                    onChange={(e) => handleChange('timezone', e.target.value)}
                                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                                                >
                                                    {timezoneOptions.map((tz) => (
                                                        <option key={tz} value={tz}>
                                                            {tz}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Latitude
                                            </label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={formData.latitude}
                                                onChange={(e) => handleChange('latitude', e.target.value)}
                                                placeholder="37.7909"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Longitude
                                            </label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={formData.longitude}
                                                onChange={(e) => handleChange('longitude', e.target.value)}
                                                placeholder="-122.3999"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'social' && (
                                <div className="space-y-3.5 animate-in fade-in-50 duration-150">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                LinkedIn Profile
                                            </label>
                                            <div className="relative">
                                                <Share2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                                <input
                                                    type="url"
                                                    value={formData.linkden}
                                                    onChange={(e) => handleChange('linkden', e.target.value)}
                                                    placeholder="https://linkedin.com/in/username"
                                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Twitter / X Profile
                                            </label>
                                            <input
                                                type="url"
                                                value={formData.twitter}
                                                onChange={(e) => handleChange('twitter', e.target.value)}
                                                placeholder="https://twitter.com/username"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Facebook Profile
                                            </label>
                                            <input
                                                type="url"
                                                value={formData.facebook}
                                                onChange={(e) => handleChange('facebook', e.target.value)}
                                                placeholder="https://facebook.com/username"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Instagram Profile
                                            </label>
                                            <input
                                                type="url"
                                                value={formData.instagram}
                                                onChange={(e) => handleChange('instagram', e.target.value)}
                                                placeholder="https://instagram.com/username"
                                                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Professional Bio / Headline
                                            </label>
                                            <div className="relative">
                                                <FileText size={14} className="absolute left-3 top-3 text-neutral-400" />
                                                <textarea
                                                    rows={3}
                                                    value={formData.metaDescription}
                                                    onChange={(e) => handleChange('metaDescription', e.target.value)}
                                                    placeholder="VP of Engineering leading enterprise digital transformation..."
                                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors resize-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'notes' && (
                                <div className="space-y-3.5 animate-in fade-in-50 duration-150">
                                    <div>
                                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                            Client Inquiry & Scope Details
                                        </label>
                                        <div className="relative">
                                            <MessageSquare size={14} className="absolute left-3 top-3 text-neutral-400" />
                                            <textarea
                                                rows={3}
                                                value={formData.message}
                                                onChange={(e) => handleChange('message', e.target.value)}
                                                placeholder="Summary of project requirements, team size, timeline, or scope..."
                                                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors resize-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                            Internal Notes & Meeting Summary
                                        </label>
                                        <textarea
                                            rows={2}
                                            value={formData.notes}
                                            onChange={(e) => handleChange('notes', e.target.value)}
                                            placeholder="Notes from discovery call, decision timeline, stakeholder contacts..."
                                            className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors resize-none"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Last Contacted At
                                            </label>
                                            <div className="relative">
                                                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                                <input
                                                    type="datetime-local"
                                                    value={formData.lastContactedAt ? formData.lastContactedAt.slice(0, 16) : ''}
                                                    onChange={(e) => handleChange('lastContactedAt', e.target.value ? new Date(e.target.value).toISOString() : null)}
                                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                                                Next Follow-up Scheduled
                                            </label>
                                            <div className="relative">
                                                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                                <input
                                                    type="datetime-local"
                                                    value={formData.nextFollowUpAt ? formData.nextFollowUpAt.slice(0, 16) : ''}
                                                    onChange={(e) => handleChange('nextFollowUpAt', e.target.value ? new Date(e.target.value).toISOString() : null)}
                                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white outline-none focus:border-primary transition-colors cursor-pointer"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="px-5 md:px-6 py-3 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between gap-3 shrink-0">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={resetForm}
                                className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                            >
                                Reset Form
                            </Button>

                            <div className="flex items-center gap-2">
                                {currentTabIndex > 0 && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={handlePrevTab}
                                        className="text-xs gap-1"
                                    >
                                        <ArrowLeft size={13} />
                                        Back
                                    </Button>
                                )}

                                {currentTabIndex < tabs.length - 1 ? (
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="sm"
                                        onClick={handleNextTab}
                                        className="text-xs gap-1"
                                    >
                                        Next
                                        <ArrowRight size={13} />
                                    </Button>
                                ) : null}

                                <PrimaryButton
                                    type="submit"
                                    className="text-xs rounded-lg font-medium h-9 min-h-9"
                                    childBtnStyleClass="px-4 py-0"
                                >
                                    {isSubmitted ? (
                                        <>
                                            <Check size={14} strokeWidth={2.5} />
                                            <span>Saved!</span>
                                        </>
                                    ) : (
                                        <span>Create Lead</span>
                                    )}
                                </PrimaryButton>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
