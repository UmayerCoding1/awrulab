'use client'

import React, { useMemo } from 'react'
import { motion } from 'motion/react'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Folder,
  type LucideIcon,
} from 'lucide-react'
import useProject from '@/hooks/useProject'
import { Card, CardContent } from '@/components/ui/card'
import { IProject } from '.'
import { cn } from '@/lib/utils'

interface StatItem {
  title: string
  value: number
  icon: LucideIcon
  iconWrapClass: string
  badgeLabel: string
  badgeClass: string
}

export function ProjectStats() {
  const { ProjectData, isLoading } = useProject()

  const statItems = useMemo<StatItem[]>(() => {
    const list: IProject[] = Array.isArray(ProjectData) ? ProjectData : []
    const totalProjects = list.length
    const activeProjects = list.filter(
      (p) => p.status?.toLowerCase() === 'active'
    ).length
    const highPriorityProjects = list.filter((p) =>
      ['high', 'highest', 'urgent'].includes(p.priority?.toLowerCase() ?? '')
    ).length
    const overdueProjects = list.filter((p) => p.isOverdue).length
    const totalTasks = list.reduce((sum, p) => sum + (p.totalTasks || 0), 0)
    const completedTasks = list.reduce(
      (sum, p) => sum + (p.completedTasks || 0),
      0
    )
    const completionRate =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    return [
      {
        title: 'Total Projects',
        value: totalProjects,
        icon: Folder,
        iconWrapClass:
          'bg-blue-50 text-blue-600 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60',
        badgeLabel:
          totalTasks > 0
            ? `${completedTasks}/${totalTasks} tasks done`
            : 'Workspace portfolio',
        badgeClass:
          'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
      },
      {
        title: 'Active Projects',
        value: activeProjects,
        icon: CheckCircle2,
        iconWrapClass:
          'bg-emerald-50 text-emerald-600 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60',
        badgeLabel: `${completionRate}% task completion`,
        badgeClass:
          completionRate > 0
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
            : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
      },
      {
        title: 'High Priority',
        value: highPriorityProjects,
        icon: AlertCircle,
        iconWrapClass:
          'bg-amber-50 text-amber-600 ring-amber-200/70 dark:bg-amber-950/50 dark:text-amber-400 dark:ring-amber-800/60',
        badgeLabel:
          highPriorityProjects > 0 ? 'Requires focus' : 'Balanced priority',
        badgeClass:
          highPriorityProjects > 0
            ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
            : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
      },
      {
        title: 'Overdue',
        value: overdueProjects,
        icon: Clock,
        iconWrapClass:
          'bg-rose-50 text-rose-600 ring-rose-200/70 dark:bg-rose-950/50 dark:text-rose-400 dark:ring-rose-800/60',
        badgeLabel:
          overdueProjects > 0 ? 'Needs attention' : 'All on schedule',
        badgeClass:
          overdueProjects > 0
            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400'
            : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
      },
    ]
  }, [ProjectData])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 space-y-3 animate-pulse"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 rounded bg-neutral-200/70 dark:bg-neutral-800" />
              <div className="h-8 w-8 rounded-lg bg-neutral-100 dark:bg-neutral-800" />
            </div>
            <div className="h-7 w-12 rounded bg-neutral-200/70 dark:bg-neutral-800" />
            <div className="h-4 w-28 rounded bg-neutral-100 dark:bg-neutral-800" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((stat, index) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.25,
              delay: index * 0.05,
              ease: 'easeOut',
            }}
            whileHover={{ y: -2 }}
          >
            <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700">
              <CardContent className="p-4 sm:p-5 gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {stat.title}
                  </span>
                  <div
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1',
                      stat.iconWrapClass
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <span className="text-2xl font-bold tracking-tight tabular-nums text-neutral-900 dark:text-white">
                  {stat.value}
                </span>

                <div>
                  <span
                    className={cn(
                      'inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium',
                      stat.badgeClass
                    )}
                  >
                    {stat.badgeLabel}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}
