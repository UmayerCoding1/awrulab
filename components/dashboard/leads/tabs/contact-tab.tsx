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
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { LeadFormInput } from '../add-leads'

interface ContactTabProps {
    formData: LeadFormInput
    errors: { name?: string; email?: string }
    avatarInputMode: 'upload' | 'preset' | 'url'
    setAvatarInputMode: (mode: 'upload' | 'preset' | 'url') => void
    isDragging: boolean
    fileInputRef: React.RefObject<HTMLInputElement | null>
    handleChange: (field: keyof LeadFormInput, value: any) => void
    handleFileInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    handleDragOver: (e: React.DragEvent) => void
    handleDragLeave: (e: React.DragEvent) => void
    handleDrop: (e: React.DragEvent) => void
    defaultAvatarPresets: string[]
}

export const ContactTab = ({
    formData,
    errors,
    avatarInputMode,
    setAvatarInputMode,
    isDragging,
    fileInputRef,
    handleChange,
    handleFileInputChange,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    defaultAvatarPresets,
}: ContactTabProps) => {
    return (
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
    )
}
