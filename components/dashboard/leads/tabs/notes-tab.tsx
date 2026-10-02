'use client'

import React from 'react'
import { MessageSquare, Calendar } from 'lucide-react'
import { LeadFormInput } from '../add-leads'

interface NotesTabProps {
    formData: LeadFormInput
    handleChange: (field: keyof LeadFormInput, value: any) => void
}

export const NotesTab = ({ formData, handleChange }: NotesTabProps) => {
    return (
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
    )
}
