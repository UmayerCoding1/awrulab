import React from 'react'
import Link from 'next/link'
import { Calendar, Plus } from 'lucide-react'
import { PrimaryButton } from '@/components/primary-button'
import { playSound } from '@/lib/sound'

export function OverviewHeader() {
    return (
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-neutral-200/80 dark:border-neutral-800/80">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
                    Overview
                </h1>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Performance analytics, active leads, delivery pipeline, and platform metrics.
                </p>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium text-neutral-600 dark:text-neutral-300 shadow-xs">
                    <Calendar size={13} className="text-neutral-400" />
                    <span>Last 30 Days</span>
                </div>
                <Link href="/dashboard/leads">
                    <PrimaryButton onClick={() => playSound('tap')} variant="outline" childBtnStyleClass='px-3 '>
                        <Plus size={13} />
                        <span>New Lead</span>
                    </PrimaryButton>
                </Link>
                <Link href="/dashboard/projects">
                    <PrimaryButton onClick={() => playSound('tap')} childBtnStyleClass='px-3'>
                        <Plus size={13} />
                        <span>New Project</span>
                    </PrimaryButton>
                </Link>
            </div>
        </header>
    )
}
