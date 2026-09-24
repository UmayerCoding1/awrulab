'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, CircleCheck, Circle } from 'lucide-react'
import { upcomingTasksData, UpcomingTaskItem } from '@/lib/awrulab-moke-data'
import { cn } from '@/lib/utils'

export function UpcomingTasksCard({ initialTasks = upcomingTasksData }: { initialTasks?: UpcomingTaskItem[] }) {
    const [tasks, setTasks] = useState<UpcomingTaskItem[]>(initialTasks)

    const toggleTask = (taskId: string) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
        )
    }

    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                <div>
                    <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        Upcoming Task
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Pending milestones, reviews, and client deliverables
                    </p>
                </div>
                <Link
                    href="/dashboard/tasks"
                    className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors"
                >
                    <span>All tasks</span>
                    <ChevronRight size={13} />
                </Link>
            </div>

            <div className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        className="py-3 flex items-start sm:items-center justify-between gap-3 group"
                    >
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                            <button
                                onClick={() => toggleTask(task.id)}
                                className="mt-0.5 sm:mt-0 text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                            >
                                {task.completed ? (
                                    <CircleCheck size={18} className="text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                    <Circle size={18} />
                                )}
                            </button>
                            <div className="min-w-0">
                                <p
                                    className={cn(
                                        'text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate',
                                        task.completed && 'line-through text-neutral-400 dark:text-neutral-500'
                                    )}
                                >
                                    {task.title}
                                </p>
                                <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                                    <span>{task.project}</span>
                                    <span>•</span>
                                    <span>Assignee: {task.assignee}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                            <span
                                className={cn(
                                    'text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border',
                                    task.priority === 'HIGH' &&
                                        'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 border-red-200/60 dark:border-red-800/40',
                                    task.priority === 'MEDIUM' &&
                                        'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200/60 dark:border-amber-800/40',
                                    task.priority === 'LOW' &&
                                        'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700'
                                )}
                            >
                                {task.priority}
                            </span>
                            <span className="text-xs text-neutral-400 dark:text-neutral-500 hidden sm:inline">
                                {task.dueDate}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
