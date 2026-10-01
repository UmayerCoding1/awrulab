'use client'

import React from 'react'
import {
    X,
    Mail,
    Building2,
    Globe,
    Tag,
    Calendar,
    Clock,
    User,
    MessageSquare,
    FileText,
    Send,
} from 'lucide-react'
import { Lead } from '@/lib/lead-mock-data'
import { PriorityBadge, formatBudget, formatDate } from '@/components/dashboard/leads/lead-badge'
import { cn } from '@/lib/utils'

interface ProposalDetailsProps {
    proposal: Lead | null
    onClose: () => void
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                {label}
            </span>
            <div className="text-sm text-neutral-900 dark:text-white">{children}</div>
        </div>
    )
}

function mockTimeline(proposal: Lead) {
    const events: { label: string; date: string }[] = []

    events.push({ label: 'Lead created', date: proposal.createdAt })

    if (proposal.lastContactedAt) {
        events.push({ label: 'Contacted', date: proposal.lastContactedAt })
    }

    events.push({ label: 'Qualified', date: proposal.updatedAt })
    events.push({ label: 'Proposal sent', date: proposal.updatedAt })

    return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export function ProposalDetails({ proposal, onClose }: ProposalDetailsProps) {
    if (!proposal) return null

    const timeline = mockTimeline(proposal)

    return (
        <>
            <div
                className="fixed inset-0 z-40 bg-black/30 backdrop-blur-xs"
                onClick={onClose}
            />
            <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-md flex flex-col bg-white dark:bg-neutral-900 border-l border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-y-auto">
                <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                    <div>
                        <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
                            Proposal Details
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                            {proposal.id}
                        </p>
                    </div>
                    <button
                        type="button"
                        id="close-proposal-details"
                        onClick={onClose}
                        className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="flex-1 p-5 space-y-6">
                    <div className="space-y-1.5">
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                            {proposal.name}
                        </h3>
                        <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 gap-1.5 rounded-md text-xs font-semibold text-amber-700 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/40 tracking-wide">
                                <span className="block w-1.5 h-1.5 rounded-full bg-amber-700" />
                                Proposal Sent
                            </span>
                            <PriorityBadge priority={proposal.priority} />
                        </div>
                    </div>

                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-100 dark:divide-neutral-800 overflow-hidden">
                        <div className="p-4 grid grid-cols-2 gap-4">
                            <DetailRow label="Email">
                                <a
                                    href={`mailto:${proposal.email}`}
                                    className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    <Mail size={13} />
                                    <span className="truncate text-xs">{proposal.email}</span>
                                </a>
                            </DetailRow>
                            <DetailRow label="Phone">
                                <span className="text-xs text-neutral-700 dark:text-neutral-300">{proposal.phone}</span>
                            </DetailRow>
                            <DetailRow label="Company">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Building2 size={13} className="text-neutral-400 shrink-0" />
                                    {proposal.company}
                                </span>
                            </DetailRow>
                            <DetailRow label="Source">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Globe size={13} className="text-neutral-400 shrink-0" />
                                    {proposal.source}
                                </span>
                            </DetailRow>
                            <DetailRow label="Service">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Tag size={13} className="text-neutral-400 shrink-0" />
                                    {proposal.service}
                                </span>
                            </DetailRow>
                            <DetailRow label="Budget">
                                <span className="text-sm font-semibold text-neutral-900 dark:text-white tabular-nums">
                                    {formatBudget(proposal.budget, proposal.currency)}
                                </span>
                            </DetailRow>
                            <DetailRow label="Assigned To">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <User size={13} className="text-neutral-400 shrink-0" />
                                    {proposal.assignedTo}
                                </span>
                            </DetailRow>
                            <DetailRow label="Sent Date">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Calendar size={13} className="text-neutral-400 shrink-0" />
                                    {formatDate(proposal.createdAt)}
                                </span>
                            </DetailRow>
                        </div>

                        <div className="p-4 grid grid-cols-2 gap-4">
                            <DetailRow label="Last Contacted">
                                {proposal.lastContactedAt ? (
                                    <span className="flex items-center gap-1.5 text-xs">
                                        <Clock size={13} className="text-neutral-400 shrink-0" />
                                        {formatDate(proposal.lastContactedAt)}
                                    </span>
                                ) : (
                                    <span className="text-xs text-neutral-400 dark:text-neutral-600">Not yet</span>
                                )}
                            </DetailRow>
                            <DetailRow label="Next Follow-up">
                                {proposal.nextFollowUpAt ? (
                                    <span className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
                                        <Calendar size={13} className="shrink-0" />
                                        {formatDate(proposal.nextFollowUpAt)}
                                    </span>
                                ) : (
                                    <span className="text-xs text-neutral-400 dark:text-neutral-600">None set</span>
                                )}
                            </DetailRow>
                        </div>
                    </div>

                    {proposal.message && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-1.5">
                                <MessageSquare size={13} className="text-neutral-400" />
                                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                    Message
                                </span>
                            </div>
                            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-4 border border-neutral-100 dark:border-neutral-800">
                                {proposal.message}
                            </p>
                        </div>
                    )}

                    {proposal.notes && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-1.5">
                                <FileText size={13} className="text-neutral-400" />
                                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                    Notes
                                </span>
                            </div>
                            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-4 border border-neutral-100 dark:border-neutral-800">
                                {proposal.notes}
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        <div className="flex items-center gap-1.5">
                            <Send size={13} className="text-neutral-400" />
                            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                Activity
                            </span>
                        </div>
                        <div className="relative pl-4 space-y-0">
                            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-neutral-200 dark:bg-neutral-700" />
                            {timeline.map((event, idx) => {
                                const isLast = idx === timeline.length - 1
                                return (
                                    <div key={idx} className="relative flex items-start gap-3 pb-4 last:pb-0">
                                        <div className={cn(
                                            'relative z-10 mt-0.5 size-3.5 rounded-full border-2 shrink-0 flex items-center justify-center',
                                            isLast
                                                ? 'border-neutral-900 dark:border-white bg-neutral-900 dark:bg-white'
                                                : 'border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900'
                                        )} />
                                        <div className="flex flex-col gap-0.5 min-w-0">
                                            <span className="text-xs font-medium text-neutral-900 dark:text-white">
                                                {event.label}
                                            </span>
                                            <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
                                                {formatDate(event.date)}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </aside>
        </>
    )
}
