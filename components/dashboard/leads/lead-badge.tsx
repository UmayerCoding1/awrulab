import { LeadStatus, LeadPriority } from '@/lib/lead-mock-data'
import { cn } from '@/lib/utils'

export function getStatusConfig(status: LeadStatus) {
    const configs: Record<LeadStatus, { label: string; className: string }> = {
        NEW: {
            label: 'New',
            className:
                'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200/60 dark:border-blue-800/40',
        },
        CONTACTED: {
            label: 'Contacted',
            className:
                'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700',
        },
        QUALIFIED: {
            label: 'Qualified',
            className:
                'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400 border-violet-200/60 dark:border-violet-800/40',
        },
        PROPOSAL_SENT: {
            label: 'Proposal',
            className:
                'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200/60 dark:border-amber-800/40',
        },
        NEGOTIATION: {
            label: 'Negotiation',
            className:
                'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 border-orange-200/60 dark:border-orange-800/40',
        },
        WON: {
            label: 'Won',
            className:
                'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/40',
        },
        LOST: {
            label: 'Lost',
            className:
                'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400 border-red-200/60 dark:border-red-800/40',
        },
    }
    return configs[status]
}

export function getPriorityConfig(priority: LeadPriority) {
    const configs: Record<LeadPriority, { label: string; dotClass: string }> = {
        LOW: {
            label: 'Low',
            dotClass: 'bg-neutral-400',
        },
        MEDIUM: {
            label: 'Medium',
            dotClass: 'bg-amber-400',
        },
        HIGH: {
            label: 'High',
            dotClass: 'bg-red-500',
        },
    }
    return configs[priority]
}

export function formatBudget(budget: number, currency: 'USD' | 'BDT') {
    if (currency === 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
        }).format(budget)
    }
    return `৳${new Intl.NumberFormat('en-BD').format(budget)}`
}

export function formatDate(dateString: string | null) {
    if (!dateString) return null
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(dateString))
}

export function StatusBadge({ status }: { status: LeadStatus }) {
    const config = getStatusConfig(status)
    return (
        <span
            className={cn(
                'inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide border',
                config.className
            )}
        >
            {config.label}
        </span>
    )
}

export function PriorityBadge({ priority }: { priority: LeadPriority }) {
    const config = getPriorityConfig(priority)
    return (
        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400">
            <span className={cn('size-1.5 rounded-full shrink-0', config.dotClass)} />
            {config.label}
        </span>
    )
}
