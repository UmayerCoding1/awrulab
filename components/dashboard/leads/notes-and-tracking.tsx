import { Calendar, FileText, MessageSquare } from 'lucide-react'
import React from 'react'
import { LeadFormInput } from './add-leads';
import { cn } from '@/lib/utils';

interface NotesAndTrackingProps {
    formData: LeadFormInput
    errors: { name?: string; email?: string }
    handleChange: (field: keyof LeadFormInput, value: any) => void
}
export const NotesAndTracking = ({
    formData,
    errors,
    handleChange,
}: NotesAndTrackingProps) => {
    return (
        <div className="w-fll bg-white shadow rounded-lg border border-neutral-200  px-6 py-4 space-y-4">
            <div className='flex items-start gap-2 sm:gap-3  px-2 py-1'>
                <FileText
                    onClick={() => window.history.back()}
                    className='w-5 h-5 mt-1' />
                <div>
                    <h2 className='text-sm sm:text-[10px] font-bold text-neutral-900 dark:text-white truncate'>
                        Notes & Tracking
                    </h2>
                    <p className='text-sm  font-medium text-neutral-500'>Add your extra information and follow-up details</p>
                </div>
            </div>


            <div className="space-y-4 animate-in fade-in-50 duration-150">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

                    <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Notes
                        </label>
                        <div className="relative">
                            <MessageSquare size={14} className="absolute left-3 top-3 text-neutral-400" />
                            <textarea
                                rows={6}
                                value={formData.notes}
                                onChange={(e) => handleChange('notes', e.target.value)}
                                placeholder="Add any notes..."
                                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors resize-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                            Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="date"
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

                </div>
            </div>
        </div>
    )
}
