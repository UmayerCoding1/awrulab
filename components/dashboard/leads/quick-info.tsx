import { Heart, Info, Tag } from 'lucide-react'
import React from 'react'
import { LeadFormInput } from './add-leads';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CurrencyOptions, LeadStatus } from '@/lib/lead-mock-data';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';

interface QuickInfoProps {
    formData: LeadFormInput
    errors: { name?: string; email?: string }
    handleChange: (field: keyof LeadFormInput, value: any) => void
}

const StatusOptions: { label: string; value: LeadStatus }[] = [
    { label: 'New', value: 'NEW' },
    { label: 'Contacted', value: 'CONTACTED' },
    { label: 'Qualified', value: 'QUALIFIED' },
    { label: 'Proposal Sent', value: 'PROPOSAL_SENT' },
    { label: 'Negotiation', value: 'NEGOTIATION' },
    { label: 'Won', value: 'WON' },
    { label: 'Lost', value: 'LOST' },
];

const PriorityOptions: { label: string; value: string }[] = [
    { label: 'High', value: 'HIGH' },
    { label: 'Medium', value: 'MEDIUM' },
    { label: 'Low', value: 'LOW' },
];

const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
        HIGH: 'bg-green-500',
        MEDIUM: 'bg-orange-500',
        LOW: 'bg-red-500',
    };

    return colors[priority] || 'bg-neutral-400';
};

const getStatusColor = (status: LeadStatus) => {
    console.log(status);
    const colors: Record<LeadStatus, string> = {
        NEW: 'bg-blue-500 text-blue-600 border-blue-500/20',
        CONTACTED: 'bg-cyan-500 text-cyan-600 border-cyan-500/20',
        QUALIFIED: 'bg-purple-500 text-purple-600 border-purple-500/20',
        PROPOSAL_SENT: 'bg-indigo-500 text-indigo-600 border-indigo-500/20',
        NEGOTIATION: 'bg-orange-500 text-orange-600 border-orange-500/20',
        WON: 'bg-green-500 text-green-600 border-green-500/20',
        LOST: 'bg-red-500 text-red-600 border-red-500/20',
    }

    return colors[status]
}

export const QuickInfo = ({ formData, handleChange, errors }: QuickInfoProps) => {
    return (
        <div className='px-2 py-4 shadow rounded-lg border border-neutral-300 '>
            <div className='flex items-center gap-2'>
                <Info className='size-4' />
                <h2 className='text-[10px] font-semibold'>Quick info</h2>
            </div>

            <div className='mt-4 space-y-4'>
             <div className='flex items-center justify-between gap-2'>
                   <div className='flex-1'>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Status <span className="text-red-500">*</span>
                    </label>
                    <div className="relative border rounded-lg">
                        <span
                            className={cn(
                                "absolute left-3 top-1/2 -translate-y-1/2 size-2 rounded-full z-10 pointer-events-none",
                                getStatusColor(formData.status || 'NEW')
                            )}
                        />
                        <Select items={StatusOptions} value={formData.status || 'NEW'}
                            onValueChange={(value) => handleChange('status', value as LeadStatus)}>
                            <SelectTrigger className={'border-none shadow-none w-full pl-9'}>
                                <SelectValue placeholder={'Select a service'} />
                            </SelectTrigger>

                            <SelectContent className={'rounded-2xl'}>
                                <SelectGroup>
                                    {StatusOptions.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div className='flex-1' >
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Priority <span className="text-red-500">*</span>
                    </label>
                    <div className="relative border rounded-lg">
                        <span
                            className={cn(
                                "absolute left-3 top-1/2 -translate-y-1/2 size-2 rounded-full z-10 pointer-events-none",
                                getPriorityColor(formData.priority || 'MEDIUM')
                            )}
                        />
                        <Select items={PriorityOptions} value={formData.priority || 'MEDIUM'}
                            onValueChange={(value) => handleChange('priority', value as LeadStatus)}>
                            <SelectTrigger className={'border-none shadow-none w-full pl-9'}>
                                <SelectValue placeholder={'Select a service'} />
                            </SelectTrigger>

                            <SelectContent className={'rounded-2xl'}>
                                <SelectGroup>
                                    {PriorityOptions.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                </div>
             </div>

                <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Budget
                    </label>

                    <div className='flex items-center gap-4'>
                        <Input type='number' value={formData.budget} defaultValue={0} onChange={(e) => handleChange('budget', e.target.value)} />
                        <Select
                            value={formData.currency}
                            onValueChange={(value) => handleChange('currency', value)}

                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select currency" />
                            </SelectTrigger>
                            <SelectContent className={'w-80'}>
                                {CurrencyOptions.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className='flex items-center justify-between px-2'>
                    <div className='flex items-center gap-2'>
                        <Heart className={cn(
                            'size-5',
                            formData.isFavorite && 'fill-red-500 text-transparent '
                        )} />
                        <p className='text-[9px] font-medium'>is Favorite</p>
                    </div>

                    <Switch id="switch-size-sm" size="sm" checked={formData.isFavorite}
                        onCheckedChange={(value) => handleChange('isFavorite', value)} />
                </div>
            </div>
        </div>
    )
}
