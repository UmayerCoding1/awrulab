import { LeadStatus, LeadPriority } from '@/lib/lead-mock-data'
import { cn } from '@/lib/utils';


interface SourceBadgeProps {
    value: string;
    isShowValue?: boolean
}

export function getStatusConfig(status: LeadStatus) {
    const configs: Record<LeadStatus, { label: string; className: string, dotClassName: string }> = {
        NEW: {
            label: 'New',
            className:
                ' text-blue-700  dark:text-blue-400 border-blue-200/60 dark:border-blue-800/40',
            dotClassName: "bg-blue-500 "
        },
        CONTACTED: {
            label: 'Contacted',
            className:
                'text-neutral-600  dark:text-neutral-400 border-neutral-200 dark:border-neutral-700',
            dotClassName: 'bg-neutral-800 '
        },
        QUALIFIED: {
            label: 'Qualified',
            className:
                ' text-violet-700  dark:text-violet-400 border-violet-200/60 dark:border-violet-800/40',
            dotClassName: 'bg-violet-700'
        },
        PROPOSAL_SENT: {
            label: 'Proposal',
            className:
                ' text-amber-700  dark:text-amber-400 border-amber-200/60 dark:border-amber-800/40',
            dotClassName: 'bg-amber-700'
        },
        NEGOTIATION: {
            label: 'Negotiation',
            className:
                ' text-orange-700  dark:text-orange-400 border-orange-200/60 dark:border-orange-800/40',
            dotClassName: 'bg-orange-700'
        },
        WON: {
            label: 'Won',
            className:
                ' text-emerald-700  dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/40',
            dotClassName: 'bg-emerald-700'
        },
        LOST: {
            label: 'Lost',
            className:
                ' text-red-600  dark:text-red-400 border-red-200/60 dark:border-red-800/40',
            dotClassName: 'bg-red-600'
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
                'inline-flex items-center px-2 py-0.5 gap-1.5 rounded-md text-xs font-semibold  tracking-wide ',
                config.className
            )}
        >
            <span className={cn(
                'block w-1.5 h-1.5 rounded-full ',
                config.dotClassName
            )} />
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

export const getSourceBadge = (value: string, isShowValue = true) => {
    const source = value.toLowerCase();
    return <div className='flex items-center gap-2'>
        <img src={
            source === 'linkedin' ? '/assets/icons/linkedin.svg'
                : source === 'referral' ? '/assets/icons/azure-users.svg'
                    : source === 'direct' ? '/assets/icons/azure-language.svg'
                        : source === 'website' ? '/assets/icons/azure-app-services.svg'
                            : source === 'google map' ? '/assets/icons/google-maps.svg'
                                : source === 'facebook' ? '/assets/icons/facebook.svg'
                                    : source === 'x' ? '/assets/icons/x.svg'
                                        : '/assets/icons/azure-language.svg'
        } alt={source}
            className='w-5 h-5'
        />
        {isShowValue && <span className='text-[9px] font-medium'>{value}</span>}
    </div>
}
