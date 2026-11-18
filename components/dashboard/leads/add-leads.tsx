'use client'

import React, { useState } from 'react'
import {
    User,
    Briefcase,
    ArrowLeft,
    MapPin,
    Share2,
    MessageSquare,
    RefreshCcw,
} from 'lucide-react'
import { Lead, LeadCurrency, LeadPriority, LeadStatus } from '@/lib/lead-mock-data'
import { Button } from '@/components/ui/button'
import { BasicInformation } from './basic-information'
import { useToast } from '@/provider/toster-provider'
import { NotesAndTracking } from './notes-and-tracking'
import { AvatarUpload } from './avatar-upload'
import { QuickInfo } from './quick-info'
import { AditionalInformation } from './aditional-information'
import { SocialLinks } from './social-links'
import { PrimaryButton } from '@/components/primary-button'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useRouter } from 'next/navigation'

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
    company: string;
    source?: string;
    service?: string;
    status?: LeadStatus;
    priority?: LeadPriority;
    budget?: number | string;
    currency?: LeadCurrency;
    message?: string;
    notes?: string;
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

type TabType = 'Besic Info' | 'deal' | 'location' | 'social' | 'notes'

interface TabItem {
    id: TabType;
    label: string;
    description: string;
    icon: React.ElementType;
}

const tabs: TabItem[] = [
    {
        id: 'Besic Info',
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
    currency: 'BDT',
    message: '',
    notes: '',
    assignedTo: 'Awru',
    isFavorite: false,
    facebook: '',
    instagram: '',
    twitter: '',
    linkden: '',
    metaDescription: '',
    lastContactedAt: new Date().toISOString(),
    nextFollowUpAt: new Date().toISOString(),
}

export const AddLeads = ({ showModalFn, onAddLead }: AddLeadsProps) => {
    const [formData, setFormData] = useState<LeadFormInput>(initialFormData)
    const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
    const { showToast } = useToast();
    const router = useRouter();

    const handleChange = (field: keyof LeadFormInput, value: string | number | boolean | null | undefined) => {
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


    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault()
            const newErrors: { name?: string; email?: string } = {}

            if (formData.name.trim() === '') {
                showToast({ title: 'Name is required', subTitle: 'Please provide your name.', duration: 1500, variant: 'error' })
                return;
            }
            if (!formData.email.trim()) {
                showToast({ title: 'Email is required', subTitle: 'Please provide your email.', duration: 1500, variant: 'error' });
                return
            } else if (!formData.email.includes('@')) {
                showToast({ title: 'Please enter a valid email', subTitle: 'Your email are not valid . Please provide a valid email.', duration: 1500, variant: 'error' });
                return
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
          
            const response: ApiResponse = await axiosInstance.post('/leads/create', newLead);
            if (response.success) {
                showToast({ title: 'Lead created successfully', subTitle: 'The lead has been added to your list.', duration: 1500, variant: 'success' });
                resetForm();
                router.push('/dashboard/leads');
            }
            console.log(response);
        } catch (error) {
            console.log(error);
        }
    }

    const resetForm = () => {
        setFormData(initialFormData)
        setErrors({})
    }

    return (
        <div className='space-y-4 '>


            <div className='flex items-start gap-2 sm:gap-3 border-b px-2 py-1'>
                <ArrowLeft
                    onClick={() => window.history.back()}
                    className='w-5 h-5 text-neutral-400 dark:text-neutral-500 cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors shrink-0 mt-1' />
                <div>
                    <h2 className='text-sm sm:text-lg font-bold text-neutral-900 dark:text-white truncate'>
                        Add New Lead
                    </h2>
                    <p className='text-sm  font-medium text-neutral-500'>Fill in details below to add new lead to your CRM</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className='w-full h-[calc(100vh-105px)] flex gap-2 '>
                <div className='flex-1 h-full  flex flex-col'>
                    <div className='flex-1 min-h-0 overflow-scroll scrollbar-hide p-2 flex flex-col gap-4'>
                        <BasicInformation errors={errors} formData={formData} handleChange={handleChange} />
                        <NotesAndTracking errors={errors} formData={formData} handleChange={handleChange} />
                        <SocialLinks errors={errors} formData={formData} handleChange={handleChange} />
                    </div>

                    <div className='px-5 md:px-6 py-3 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between gap-3 shrink-0 w-full h-16'>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={resetForm}
                            className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                        >
                            <RefreshCcw />
                            Reset Form
                        </Button>

                        <PrimaryButton
                            type="submit"
                            className="text-xs"
                        >
                            Add Lead
                        </PrimaryButton>
                    </div>
                </div>
                <div className="w-120 h-full overflow-scroll scrollbar-hide shrink-0 px-2 py-2 shadow rounded-lg border border-neutral-200 space-y-2 ">
                    <AvatarUpload handleChange={handleChange} />
                    <QuickInfo errors={errors} formData={formData} handleChange={handleChange} />
                    <AditionalInformation formData={formData} errors={errors} handleChange={handleChange} />

                </div>
            </form>



        </div>
    )
}
