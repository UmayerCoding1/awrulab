'use client'

import React from 'react'
import {
    X,
    Mail,
    Phone,
    Building2,
    Globe,
    Tag,
    Calendar,
    Clock,
    User,
    MessageSquare,
    FileText,
    CheckCircle2,
    Circle,
    Dot,
} from 'lucide-react'
import { Lead } from '@/lib/lead-mock-data'
import { StatusBadge, PriorityBadge, formatBudget, formatDate } from './lead-badge'
import { cn } from '@/lib/utils'

interface LeadDetailsProps {
    lead: Lead | null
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

function mockTimeline(lead: Lead) {
    const events: { label: string; date: string; icon: typeof Circle }[] = []

    events.push({ label: 'Lead created', date: lead.createdAt, icon: Circle })

    if (lead.lastContactedAt) {
        events.push({ label: 'Contacted', date: lead.lastContactedAt, icon: CheckCircle2 })
    }

    if (lead.status === 'QUALIFIED' || lead.status === 'PROPOSAL_SENT' || lead.status === 'NEGOTIATION' || lead.status === 'WON' || lead.status === 'LOST') {
        events.push({ label: 'Qualified', date: lead.updatedAt, icon: CheckCircle2 })
    }

    if (lead.status === 'PROPOSAL_SENT' || lead.status === 'NEGOTIATION' || lead.status === 'WON' || lead.status === 'LOST') {
        events.push({ label: 'Proposal sent', date: lead.updatedAt, icon: CheckCircle2 })
    }

    if (lead.status === 'WON') {
        events.push({ label: 'Deal won', date: lead.updatedAt, icon: CheckCircle2 })
    }

    if (lead.status === 'LOST') {
        events.push({ label: 'Lead lost', date: lead.updatedAt, icon: CheckCircle2 })
    }

    return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export function LeadDetails({ lead, onClose }: LeadDetailsProps) {
    if (!lead) return null

    const timeline = mockTimeline(lead)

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
                            Lead Details
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                            {lead.id}
                        </p>
                    </div>
                    <button
                        type="button"
                        id="close-lead-details"
                        onClick={onClose}
                        className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="flex-1 p-5 space-y-6">
                    <div className="space-y-1.5">
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                            {lead.name}
                        </h3>
                        <div className="flex items-center gap-2">
                            <StatusBadge status={lead.status} />
                            <PriorityBadge priority={lead.priority} />
                        </div>
                    </div>

                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-100 dark:divide-neutral-800 overflow-hidden">
                        <div className="p-4 grid grid-cols-2 gap-4">
                            <DetailRow label="Email">
                                <a
                                    href={`mailto:${lead.email}`}
                                    className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    <Mail size={13} />
                                    <span className="truncate text-xs">{lead.email}</span>
                                </a>
                            </DetailRow>
                            <DetailRow label="Phone">
                                <span className="text-xs text-neutral-700 dark:text-neutral-300">{lead.phone}</span>
                            </DetailRow>
                            <DetailRow label="Company">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Building2 size={13} className="text-neutral-400 shrink-0" />
                                    {lead.company}
                                </span>
                            </DetailRow>
                            <DetailRow label="Source">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Globe size={13} className="text-neutral-400 shrink-0" />
                                    {lead.source}
                                </span>
                            </DetailRow>
                            <DetailRow label="Service">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Tag size={13} className="text-neutral-400 shrink-0" />
                                    {lead.service}
                                </span>
                            </DetailRow>
                            <DetailRow label="Budget">
                                <span className="text-sm font-semibold text-neutral-900 dark:text-white tabular-nums">
                                    {formatBudget(lead.budget, lead.currency)}
                                </span>
                            </DetailRow>
                            <DetailRow label="Assigned To">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <User size={13} className="text-neutral-400 shrink-0" />
                                    {lead.assignedTo}
                                </span>
                            </DetailRow>
                            <DetailRow label="Created">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Calendar size={13} className="text-neutral-400 shrink-0" />
                                    {formatDate(lead.createdAt)}
                                </span>
                            </DetailRow>
                        </div>

                        <div className="p-4 grid grid-cols-2 gap-4">
                            <DetailRow label="Last Contacted">
                                {lead.lastContactedAt ? (
                                    <span className="flex items-center gap-1.5 text-xs">
                                        <Clock size={13} className="text-neutral-400 shrink-0" />
                                        {formatDate(lead.lastContactedAt)}
                                    </span>
                                ) : (
                                    <span className="text-xs text-neutral-400 dark:text-neutral-600">Not yet</span>
                                )}
                            </DetailRow>
                            <DetailRow label="Next Follow-up">
                                {lead.nextFollowUpAt ? (
                                    <span className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
                                        <Calendar size={13} className="shrink-0" />
                                        {formatDate(lead.nextFollowUpAt)}
                                    </span>
                                ) : (
                                    <span className="text-xs text-neutral-400 dark:text-neutral-600">None set</span>
                                )}
                            </DetailRow>
                        </div>
                    </div>

                    {lead.message && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-1.5">
                                <MessageSquare size={13} className="text-neutral-400" />
                                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                    Message
                                </span>
                            </div>
                            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-4 border border-neutral-100 dark:border-neutral-800">
                                {lead.message}
                            </p>
                        </div>
                    )}

                    {lead.notes && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-1.5">
                                <FileText size={13} className="text-neutral-400" />
                                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                    Notes
                                </span>
                            </div>
                            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-4 border border-neutral-100 dark:border-neutral-800">
                                {lead.notes}
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        <div className="flex items-center gap-1.5">
                            <Clock size={13} className="text-neutral-400" />
                            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                                Activity
                            </span>
                        </div>
                        <div className="relative pl-4 space-y-0">
                            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-neutral-200 dark:bg-neutral-700" />
                            {timeline.map((event, idx) => {
                                const Icon = event.icon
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
