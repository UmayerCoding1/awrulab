
import React from 'react'
import Link from 'next/link'
import {
    FolderKanban,
    Users,
    CreditCard,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    TrendingUp,
    Plus,
    LucideIcon
} from 'lucide-react';


interface RevenueBreakdown {
    label: string;
    percentage: number;
    amount: string;
}

interface Stats {
    title: string;
    value: string;
    change: string;
    icon: LucideIcon;
    breakdown?: RevenueBreakdown[];
}
import { PrimaryButton } from '../primary-button'
export default function AwrulabOverview() {
    const stats: Stats[] = [
        {
            title: "Total Revenue",
            value: "$42,850",
            change: "+12%",
            icon: FolderKanban,
            breakdown: [
                { label: "Template", percentage: 52, amount: "$22,282" },
                { label: "Project", percentage: 35, amount: "$14,998" },
                { label: "Others", percentage: 13, amount: "$5,570" },
            ],
        },
        {
            title: "Active Projects",
            value: "148",
            change: "+28%",
            icon: Users,
        },
        {
            title: "Total Leads",
            value: "148",
            change: "+18%",
            icon: CreditCard,
        },
        {
            title: "Proposals Sent",
            value: "24",
            change: "+2.4%",
            icon: TrendingUp,
        },
        {
            title: "Total Clients",
            value: "24",
            change: "+2.4%",
            icon: Users,
        }
    ]

    const recentProjects = [
        {
            name: "AwruLab SaaS Platform",
            client: "Acme Corp",
            status: "In Progress",
            budget: "$12,000",
        },
        {
            name: "AI Customer Support Agent",
            client: "Starlight Digital",
            status: "Completed",
            budget: "$6,500",
        },
        {
            name: "E-Commerce Automation",
            client: "Nova Retail",
            status: "Under Review",
            budget: "$8,200",
        },
    ]
    return (
        <div className="flex-1   p-2  space-y-6">

            <section className='flex items-center justify-between'>
                <div>overview header</div>
                <div className='flex items-center gap-2'>
                    <PrimaryButton variant='outline'>
                        <Plus size={13} />
                        <p>New Lead</p>
                    </PrimaryButton>
                    <PrimaryButton >
                        <Plus size={13} />
                        <p>New Project</p>
                    </PrimaryButton>
                </div>
            </section>

            {/* cards */}
            <section className='flex gap-2'>
                <RevenueCard data={stats[0]} />
                <div className='grid grid-cols-3 gap-2 flex-1'>
                    {stats.slice(1, 5).map((s, i) => <div key={i}>
                        {s.title}
                    </div>)}
                </div>
            </section>

        </div>
    )
};



const defaultBreakdown: RevenueBreakdown[] = [
    { label: "Template", percentage: 52, amount: "$22,282" },
    { label: "Project", percentage: 35, amount: "$14,998" },
    { label: "Others", percentage: 13, amount: "$5,570" },
];

const RevenueCard = ({ data }: { data: Stats }) => {
    const items = data.breakdown ?? defaultBreakdown;

    return (
        <div className='border border-neutral-200 dark:border-neutral-800 rounded-xl w-1/3 p-3.5 bg-card flex flex-col justify-between gap-3'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                    <div className='p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'>
                        <data.icon size={16} />
                    </div>
                    <h2 className='text-sm font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400'>
                        {data.title}
                    </h2>
                </div>
                {data.change && (
                    <span className='text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full'>
                        {data.change}
                    </span>
                )}
            </div>

            <div>
                <h2 className='text-2xl font-bold tracking-tight'>{data.value}</h2>
            </div>

            <div className='grid grid-cols-3 gap-2 pt-1'>
                {items.map((item) => (
                    <div
                        key={item.label}
                        className='p-2.5 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-neutral-900/60 flex flex-col gap-1.5'
                    >
                        <div className='flex items-center justify-between gap-1'>
                            <span className='text-xs text-neutral-500 dark:text-neutral-400 truncate'>
                                {item.label}
                            </span>
                            <span className='text-xs font-semibold text-neutral-800 dark:text-neutral-200'>
                                {item.percentage}%
                            </span>
                        </div>
                        <span className='text-xs font-medium text-neutral-900 dark:text-neutral-100'>
                            {item.amount}
                        </span>
                        <div className='w-full h-1 bg-neutral-200/80 dark:bg-neutral-800 rounded-full overflow-hidden'>
                            <div
                                className='h-full bg-primary rounded-full'
                                style={{ width: `${item.percentage}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}