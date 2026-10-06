'use client'

import React, { useState } from 'react'
import { MailCheck, Upload, Plus, Search, Filter, MoreVertical, CheckCircle2, XCircle, Clock, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/primary-button'
import { cn } from '@/lib/utils'
import { UploadModal } from '@/components/dashboard/email-verification/upload-modal'

interface EmailEntry {
    id: string
    name: string
    email: string
    company: string
    status: 'Verified' | 'Pending' | 'Failed'
    date: string
}

const mockEmails: EmailEntry[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com', company: 'Awru', status: 'Verified', date: '2026-10-05' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', company: 'TechCorp', status: 'Pending', date: '2026-10-05' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', company: 'StartupXYZ', status: 'Failed', date: '2026-10-04' },
    { id: '4', name: 'Alice Brown', email: 'alice@example.com', company: 'DesignCo', status: 'Verified', date: '2026-10-04' },
    { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', company: 'DevStudio', status: 'Pending', date: '2026-10-03' },
]

const statusConfig = {
    Verified: {
        icon: CheckCircle2,
        bg: 'bg-green-50 dark:bg-green-900/20',
        text: 'text-green-700 dark:text-green-400',
        border: 'border-green-200 dark:border-green-800',
    },
    Pending: {
        icon: Clock,
        bg: 'bg-yellow-50 dark:bg-yellow-900/20',
        text: 'text-yellow-700 dark:text-yellow-400',
        border: 'border-yellow-200 dark:border-yellow-800',
    },
    Failed: {
        icon: XCircle,
        bg: 'bg-red-50 dark:bg-red-900/20',
        text: 'text-red-700 dark:text-red-400',
        border: 'border-red-200 dark:border-red-800',
    },
}

export default function EmailVerificationPage() {
    const [emails] = useState<EmailEntry[]>(mockEmails)
    const [searchQuery, setSearchQuery] = useState('')
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)

    const filteredEmails = emails.filter(
        (email) =>
            email.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            email.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            email.company.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const stats = {
        total: emails.length,
        verified: emails.filter((e) => e.status === 'Verified').length,
        pending: emails.filter((e) => e.status === 'Pending').length,
        failed: emails.filter((e) => e.status === 'Failed').length,
    }

    return (
        <div className="h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
            <div className="shrink-0 px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                            <MailCheck size={20} className="text-primary" />
                        </div>
                        <div>
                            <h1 className="text-sm font-bold text-neutral-900 dark:text-white">Email Verification</h1>
                            <p className="text-xs text-neutral-500">Manage and verify email addresses</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="text-xs h-8"
                        >
                            <RefreshCcw size={13} />
                            Refresh
                        </Button>
                        <PrimaryButton
                            onClick={() => setIsUploadModalOpen(true)}
                            className="text-xs rounded-md font-medium h-8"
                            childBtnStyleClass="px-3 py-0 rounded-md"
                        >
                            <Upload size={13} />
                            Upload
                        </PrimaryButton>
                    </div>
                </div>
            </div>

            <div className="shrink-0 px-6 py-3 bg-neutral-50 dark:bg-neutral-900/50">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">Total:</span>
                            <span className="text-xs font-bold text-neutral-900 dark:text-white">{stats.total}</span>
                        </div>
                        <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                            <span className="text-xs font-medium text-green-700 dark:text-green-400">Verified:</span>
                            <span className="text-xs font-bold text-green-900 dark:text-green-300">{stats.verified}</span>
                        </div>
                        <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                            <span className="text-xs font-medium text-yellow-700 dark:text-yellow-400">Pending:</span>
                            <span className="text-xs font-bold text-yellow-900 dark:text-yellow-300">{stats.pending}</span>
                        </div>
                        <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                            <span className="text-xs font-medium text-red-700 dark:text-red-400">Failed:</span>
                            <span className="text-xs font-bold text-red-900 dark:text-red-300">{stats.failed}</span>
                        </div>
                    </div>
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                            type="text"
                            placeholder="Search emails..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-1.5 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all w-64"
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide px-6 py-4">
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                    <table className="w-full text-xs">
                        <thead>
                            <tr className="bg-neutral-50 dark:bg-neutral-800/50 border-b border-neutral-200 dark:border-neutral-700">
                                <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-400">Name</th>
                                <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-400">Email</th>
                                <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-400">Company</th>
                                <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-400">Status</th>
                                <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-400">Date</th>
                                <th className="px-4 py-3 text-right font-semibold text-neutral-600 dark:text-neutral-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmails.map((email) => {
                                const config = statusConfig[email.status]
                                const StatusIcon = config.icon
                                return (
                                    <tr
                                        key={email.id}
                                        className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors"
                                    >
                                        <td className="px-4 py-3">
                                            <span className="font-medium text-neutral-900 dark:text-white">{email.name}</span>
                                        </td>
                                        <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">{email.email}</td>
                                        <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">{email.company}</td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={cn(
                                                    'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium border',
                                                    config.bg,
                                                    config.text,
                                                    config.border
                                                )}
                                            >
                                                <StatusIcon size={10} />
                                                {email.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-neutral-500">{email.date}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end">
                                                <button className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                                                    <MoreVertical size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                    {filteredEmails.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-12 text-neutral-400">
                            <MailCheck size={32} className="mb-2 opacity-50" />
                            <p className="text-xs">No emails found</p>
                        </div>
                    )}
                </div>
            </div>

            <UploadModal
                isOpen={isUploadModalOpen}
                onClose={() => setIsUploadModalOpen(false)}
            />
        </div>
    )
}
