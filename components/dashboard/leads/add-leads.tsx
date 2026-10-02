'use client'

import React, { useState, useRef } from 'react'
import {
    X,
    User,
    Sparkles,
    Check,
    Briefcase,
    ChevronRight,
    ArrowRight,
    ArrowLeft,
    MapPin,
    Share2,
    MessageSquare,
} from 'lucide-react'
import { Lead, LeadCurrency, LeadPriority, LeadStatus } from '@/lib/lead-mock-data'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/primary-button'
import { cn } from '@/lib/utils'
import { ContactTab } from './tabs/contact-tab'
import { DealTab } from './tabs/deal-tab'
import { LocationTab } from './tabs/location-tab'
import { SocialTab } from './tabs/social-tab'
import { NotesTab } from './tabs/notes-tab'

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
            facebook: formData.facebook?.trim() || '',
            instagram: formData.instagram?.trim() || '',
            twitter: formData.twitter?.trim() || '',
            linkden: formData.linkden?.trim() || '',
            metaDescription: formData.metaDescription?.trim() || `${formData.name} from ${formData.company || 'New Lead'}`,
            lastContactedAt: formData.lastContactedAt || null,
            nextFollowUpAt: formData.nextFollowUpAt || null,
        }

        console.log(newLead);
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
                                <ContactTab
                                    formData={formData}
                                    errors={errors}
                                    avatarInputMode={avatarInputMode}
                                    setAvatarInputMode={setAvatarInputMode}
                                    isDragging={isDragging}
                                    fileInputRef={fileInputRef}
                                    handleChange={handleChange}
                                    handleFileInputChange={handleFileInputChange}
                                    handleDragOver={handleDragOver}
                                    handleDragLeave={handleDragLeave}
                                    handleDrop={handleDrop}
                                    defaultAvatarPresets={defaultAvatarPresets}
                                />
                            )}

                            {activeTab === 'deal' && (
                                <DealTab
                                    formData={formData}
                                    handleChange={handleChange}
                                />
                            )}

                            {activeTab === 'location' && (
                                <LocationTab
                                    formData={formData}
                                    handleChange={handleChange}
                                />
                            )}

                            {activeTab === 'social' && (
                                <SocialTab
                                    formData={formData}
                                    handleChange={handleChange}
                                />
                            )}

                            {activeTab === 'notes' && (
                                <NotesTab
                                    formData={formData}
                                    handleChange={handleChange}
                                />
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
