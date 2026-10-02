'use client'

import React from 'react'
import { Share2, FileText } from 'lucide-react'
import { LeadFormInput } from '../add-leads'

interface SocialTabProps {
    formData: LeadFormInput
    handleChange: (field: keyof LeadFormInput, value: any) => void
}

export const SocialTab = ({ formData, handleChange }: SocialTabProps) => {
    return (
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
    )
}
