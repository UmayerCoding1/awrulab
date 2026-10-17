'use client'

import React, { useState } from 'react'
import { MailCheck, Upload, Plus, Search, Filter, MoreVertical, CheckCircle2, XCircle, Clock, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/primary-button'
import { cn } from '@/lib/utils'
import { UploadModal } from '@/components/dashboard/email-verification/upload-modal'
import { useToast } from '@/provider/toster-provider'
import axios from 'axios'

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
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [sheetFiledsName, setSheetFiledsNames] = useState<string[]>([]);
    const [sheetData, setSheetData] = useState<string[]>([]);
    const [leadStatus, setLeadStatus] = useState<string | null>(null);
    const { showToast } = useToast();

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

    const handleSheetUpload = async () => {
        try {
            const emailIndex = sheetFiledsName.findIndex(
                (field) => field.trim().toLowerCase() === 'email'
            );
            if (emailIndex < 0) {
                return showToast({
                    title: 'In this sheet email filed are not found.',
                    subTitle: 'Please check your sheet and reupload. ',
                    duration: 2000,
                    variant: 'error'
                })
            }
            const emails = sheetData.map((row) => row[emailIndex]);
            console.log(process.env.NEXT_PUBLIC_BACKEND_URL)
            const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/email/check-valid`, { emails }, { withCredentials: true });
            console.log(data);
        } catch (error) {
            console.log(error)
        }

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



            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide px-6 py-4">
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                    <table className="w-full text-xs">
                        <thead>
                            <tr className="bg-neutral-50 dark:bg-neutral-800/50 border-b border-neutral-200 dark:border-neutral-700">
                                <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-400">Status</th>
                                {sheetFiledsName.map((name, inx) => <th key={inx} className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-400">{name}</th>)}

                            </tr>
                        </thead>
                        <tbody>
                            {sheetData.map((data: any, inx) => {
                                return <tr key={inx}>
                                    <td className="px-3 py-2">{leadStatus === null ? 'Process' : leadStatus}</td>
                                    {data.map((value: any, index: number) => (
                                        <td key={index} className="px-3 py-2">
                                            {value}
                                        </td>
                                    ))}
                                </tr>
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
                setSheetFiledsNames={setSheetFiledsNames}
                setSheetData={setSheetData}
                handleSheetUpload={handleSheetUpload}
            />
        </div>
    )
}
