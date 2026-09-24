import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { activeProjectsData, ActiveProjectItem } from '@/lib/awrulab-moke-data'
import { cn } from '@/lib/utils'

export function ActiveProjectsCard({ projects = activeProjectsData }: { projects?: ActiveProjectItem[] }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
                <div>
                    <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        Active Project
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Production delivery status, completion milestones, and team assignments
                    </p>
                </div>
                <Link
                    href="/dashboard/projects"
                    className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors"
                >
                    <span>View all projects</span>
                    <ChevronRight size={13} />
                </Link>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm mt-2">
                    <thead>
                        <tr className="border-b border-neutral-100 dark:border-neutral-800/80 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                            <th className="py-3 pr-4 font-medium">Project</th>
                            <th className="py-3 px-4 font-medium">Category</th>
                            <th className="py-3 px-4 font-medium">Progress</th>
                            <th className="py-3 px-4 font-medium">Status</th>
                            <th className="py-3 px-4 font-medium">Budget</th>
                            <th className="py-3 px-4 font-medium">Deadline</th>
                            <th className="py-3 pl-4 text-right font-medium">Team</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                        {projects.map((project) => (
                            <tr key={project.id} className="hover:bg-neutral-50/60 dark:hover:bg-neutral-800/30 transition-colors">
                                <td className="py-3.5 pr-4">
                                    <div className="font-semibold text-neutral-900 dark:text-neutral-100">
                                        {project.name}
                                    </div>
                                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                                        {project.client}
                                    </div>
                                </td>
                                <td className="py-3.5 px-4 text-xs text-neutral-600 dark:text-neutral-300">
                                    <span className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/60 dark:border-neutral-700/60">
                                        {project.category}
                                    </span>
                                </td>
                                <td className="py-3.5 px-4 min-w-[140px]">
                                    <div className="flex items-center justify-between text-xs mb-1">
                                        <span className="font-medium text-neutral-800 dark:text-neutral-200">
                                            {project.progress}%
                                        </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-neutral-900 dark:bg-neutral-100 rounded-full"
                                            style={{ width: `${project.progress}%` }}
                                        />
                                    </div>
                                </td>
                                <td className="py-3.5 px-4">
                                    <span
                                        className={cn(
                                            'text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border',
                                            project.status === 'Completed' &&
                                                'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/40',
                                            project.status === 'In Progress' &&
                                                'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200/60 dark:border-blue-800/40',
                                            project.status === 'Testing' &&
                                                'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400 border-violet-200/60 dark:border-violet-800/40',
                                            project.status === 'Review' &&
                                                'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200/60 dark:border-amber-800/40'
                                        )}
                                    >
                                        {project.status}
                                    </span>
                                </td>
                                <td className="py-3.5 px-4 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                                    {project.budget}
                                </td>
                                <td className="py-3.5 px-4 text-xs text-neutral-500 dark:text-neutral-400">
                                    {project.deadline}
                                </td>
                                <td className="py-3.5 pl-4 text-right">
                                    <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                                        {project.teamCount} members
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
