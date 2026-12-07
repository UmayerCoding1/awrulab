'use client'

import React from 'react'
import { format, isValid } from 'date-fns'
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  LayoutList,
  type LucideIcon,
} from 'lucide-react'
import { useProjectStore } from '@/store/project.store'
import { StatusChart } from './status-chart'
import { ProjectActivity } from './projext-activity'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface SummaryProps {
  setActiveTab: (tab: 'summary' | 'board' | 'attachments' | 'api' | 'development') => void
}

interface StatCardItem {
  title: string
  value: number
  icon: LucideIcon
  iconWrapClass: string
  badgeLabel: string
  badgeClass: string
}

const PROGRESS_SEGMENTS = [
  { key: 'done', label: 'Completed', colorClass: 'bg-emerald-500' },
  { key: 'inProgress', label: 'In progress', colorClass: 'bg-blue-500' },
  { key: 'inReview', label: 'In review', colorClass: 'bg-purple-500' },
  { key: 'todo', label: 'To do', colorClass: 'bg-orange-500' },
] as const

const Summary = ({ setActiveTab }: SummaryProps) => {
  const { summary, project } = useProjectStore()

  if (!summary) {
    return (
      <div className="p-4 sm:p-6">
        <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
          <CardContent className="flex flex-col items-center justify-center text-center py-12 px-4">
            <div className="w-11 h-11 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3">
              <LayoutList className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
            </div>
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              No summary data available
            </h2>
            <p className="mt-1 text-xs text-muted-foreground max-w-64">
              Task metrics, status breakdowns, and recent activity will appear here once work begins.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setActiveTab('board')}
              className="mt-4 cursor-pointer"
            >
              <span>Open board</span>
              <ArrowUpRight className="size-3.5" />
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const { statistics, chartData } = summary
  const completionRate =
    statistics.totalTasks > 0
      ? Math.round((statistics.completedTasks / statistics.totalTasks) * 100)
      : 0
  const activeTasks = chartData.totalInProgressTask + chartData.totalInReviewTask
  const segmentCounts = {
    done: chartData.totalDoneTask,
    inProgress: chartData.totalInProgressTask,
    inReview: chartData.totalInReviewTask,
    todo: chartData.totalTodoTask,
  }
  const totalChartTasks =
    segmentCounts.done +
    segmentCounts.inProgress +
    segmentCounts.inReview +
    segmentCounts.todo

  const formattedEndDate =
    project?.endDate && isValid(new Date(project.endDate))
      ? format(new Date(project.endDate), 'MMM d, yyyy')
      : null

  const statItems: StatCardItem[] = [
    {
      title: 'Total Tasks',
      value: statistics.totalTasks,
      icon: LayoutList,
      iconWrapClass:
        'bg-blue-50 text-blue-600 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60',
      badgeLabel:
        statistics.totalTasks > 0
          ? `${activeTasks} active · ${chartData.totalTodoTask} to do`
          : 'No tasks yet',
      badgeClass:
        'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
    },
    {
      title: 'Completed',
      value: statistics.completedTasks,
      icon: CheckCircle2,
      iconWrapClass:
        'bg-emerald-50 text-emerald-600 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60',
      badgeLabel: `${completionRate}% completion rate`,
      badgeClass:
        completionRate > 0
          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
          : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
    },
    {
      title: 'High Priority',
      value: statistics.highPriorityTasks,
      icon: AlertCircle,
      iconWrapClass:
        'bg-rose-50 text-rose-600 ring-rose-200/70 dark:bg-rose-950/50 dark:text-rose-400 dark:ring-rose-800/60',
      badgeLabel:
        statistics.highPriorityTasks > 0 ? 'Needs attention' : 'None flagged',
      badgeClass:
        statistics.highPriorityTasks > 0
          ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400'
          : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
    },
    {
      title: 'Due Soon',
      value: statistics.dueSoon,
      icon: Clock,
      iconWrapClass:
        'bg-amber-50 text-amber-600 ring-amber-200/70 dark:bg-amber-950/50 dark:text-amber-400 dark:ring-amber-800/60',
      badgeLabel:
        statistics.dueSoon > 0 ? 'Upcoming deadlines' : 'Schedule clear',
      badgeClass:
        statistics.dueSoon > 0
          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
          : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
    },
  ]

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Project summary
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Track task progress, status distribution, and recent project activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project?.isOverdue && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 text-xs font-medium text-rose-700 dark:text-rose-400 ring-1 ring-rose-200/70 dark:ring-rose-800/60">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              Overdue
            </span>
          )}
          {formattedEndDate && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-600 dark:text-neutral-300">
              <Calendar className="size-3" />
              Due {formattedEndDate}
            </span>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setActiveTab('board')}
            className="cursor-pointer"
          >
            <span>View board</span>
            <ArrowUpRight className="size-3.5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((stat) => {
          const Icon = stat.icon
          return (
            <Card
              key={stat.title}
              className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
            >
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

                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-bold tracking-tight tabular-nums text-neutral-900 dark:text-white">
                    {stat.value}
                  </span>
                </div>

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
          )
        })}
      </div>

      <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
        <CardContent className="p-4 sm:px-5 sm:py-4 gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                Overall progress
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {statistics.completedTasks} of {statistics.totalTasks}{' '}
                {statistics.totalTasks === 1 ? 'task' : 'tasks'} completed
              </span>
            </div>
            <span className="text-xs font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
              {completionRate}%
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden flex gap-0.5">
            {totalChartTasks > 0 &&
              PROGRESS_SEGMENTS.map((segment) => {
                const count = segmentCounts[segment.key]
                if (count <= 0) return null
                const widthPct = (count / totalChartTasks) * 100
                return (
                  <div
                    key={segment.key}
                    style={{ width: `${widthPct}%` }}
                    className={cn('h-full transition-all duration-500', segment.colorClass)}
                  />
                )
              })}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {PROGRESS_SEGMENTS.map((segment) => (
              <div key={segment.key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className={cn('h-2 w-2 rounded-full', segment.colorClass)} />
                <span>{segment.label}</span>
                <span className="font-medium text-neutral-900 dark:text-neutral-100 tabular-nums">
                  {segmentCounts[segment.key]}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <div className="min-w-0">
          <StatusChart
            chartsData={{
              todo: chartData.totalTodoTask,
              inProgress: chartData.totalInProgressTask,
              done: chartData.totalDoneTask,
              inReview: chartData.totalInReviewTask,
            }}
            setActiveTab={setActiveTab}
          />
        </div>
        <div className="min-w-0">
          <ProjectActivity activitys={summary.activitys} />
        </div>
      </div>
    </div>
  )
}

export default Summary
