import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { newUsersList, NewUserItem } from '@/lib/awrulab-moke-data'
import { cn } from '@/lib/utils'

export function NewUsersCard({ users = newUsersList }: { users?: NewUserItem[] }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                <div>
                    <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        New Users
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Last 5 user registrations
                    </p>
                </div>
                <Link
                    href="/dashboard/users"
                    className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors"
                >
                    <span>View all</span>
                    <ChevronRight size={13} />
                </Link>
            </div>

            <div className="divide-y divide-neutral-100 dark:divide-neutral-800/60 my-2">
                {users.map((user) => (
                    <div key={user.id} className="py-3 flex items-center justify-between gap-3 group">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="relative shrink-0">
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-9 h-9 rounded-full object-cover border border-neutral-200 dark:border-neutral-700"
                                />
                                <span
                                    className={cn(
                                        'absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-neutral-900',
                                        user.status === 'online' && 'bg-emerald-500',
                                        user.status === 'away' && 'bg-amber-500',
                                        user.status === 'offline' && 'bg-neutral-400'
                                    )}
                                />
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate group-hover:text-primary transition-colors">
                                    {user.name}
                                </p>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                                    {user.role}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                            <span className="text-[11px] px-2 py-0.5 rounded-md font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/60">
                                {user.plan}
                            </span>
                            <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
                                {user.joinedTime}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                    <span>Active in workspace</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">3 Online now</span>
                </div>
            </div>
        </div>
    )
}
