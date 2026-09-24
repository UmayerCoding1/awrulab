import React from 'react'
import Link from 'next/link'
import {
    ChevronRight,
    ArrowRight,
    UserPlus,
    FolderPlus,
    FileText,
    LayoutTemplate,
    Receipt,
    Bot
} from 'lucide-react'
import { quickActionsData, QuickActionItem } from '@/lib/awrulab-moke-data'

export function QuickActionsCard({ actions = quickActionsData }: { actions?: QuickActionItem[] }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                            Quick Actions
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Direct shortcuts to key agency operations and modules
                        </p>
                    </div>
                    <span className="text-xs text-neutral-400 dark:text-neutral-500">
                        Shortcuts
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
                    {actions.map((qa) => {
                        const IconComponent =
                            qa.iconName === 'UserPlus'
                                ? UserPlus
                                : qa.iconName === 'FolderPlus'
                                ? FolderPlus
                                : qa.iconName === 'FileText'
                                ? FileText
                                : qa.iconName === 'LayoutTemplate'
                                ? LayoutTemplate
                                : qa.iconName === 'Receipt'
                                ? Receipt
                                : Bot

                        return (
                            <Link
                                key={qa.id}
                                href={qa.href}
                                className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/40 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all flex items-start gap-2.5 group"
                            >
                                <div className="p-2 rounded-md bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-800 shadow-2xs group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 transition-colors shrink-0">
                                    <IconComponent size={15} />
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-primary transition-colors">
                                            {qa.title}
                                        </p>
                                        <ChevronRight
                                            size={12}
                                            className="text-neutral-400 group-hover:translate-x-0.5 transition-transform"
                                        />
                                    </div>
                                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                                        {qa.description}
                                    </p>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 mt-2">
                <Link
                    href="/dashboard/settings"
                    className="w-full py-2 flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg transition-colors border border-neutral-200/60 dark:border-neutral-800"
                >
                    <span>Workspace Settings</span>
                    <ArrowRight size={13} />
                </Link>
            </div>
        </div>
    )
}
