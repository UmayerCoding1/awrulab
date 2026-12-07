'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format, isValid } from 'date-fns'
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  FolderKanban,
  GitBranch,
  Layers,
  Loader2,
  Tag,
  Trash2,
} from 'lucide-react'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useProjectById } from '@/hooks/useProject'
import { useProjectStore } from '@/store/project.store'
import { useToast } from '@/provider/toster-provider'
import { getPriorityLabel } from '../../add-project-modal'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { COLUMNS, formatOptionLabel, type Status } from './board-constants'
import { cn } from '@/lib/utils'

interface TaskDetailsPageProps {
  projectId: string
  taskId: string
}

function formatDateValue(
  value: Date | string | undefined,
  pattern: string
): string {
  if (!value) return 'Not set'
  const date = new Date(value)
  return isValid(date) ? format(date, pattern) : 'Not set'
}

export function TaskDetailsPage({ projectId, taskId }: TaskDetailsPageProps) {
  const router = useRouter()
  const { ProjectData, isLoading, projectRefetch } = useProjectById(projectId)
  const { tasks } = useProjectStore()
  const { showToast } = useToast()

  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [copiedBranch, setCopiedBranch] = useState(false)

  const task = useMemo(() => {
    const storeMatch = tasks.find((item) => item.id === taskId)
    if (storeMatch) return storeMatch
    const projectTasks = ProjectData?.tasks as typeof tasks | undefined
    return projectTasks?.find((item) => item.id === taskId) ?? null
  }, [ProjectData, taskId, tasks])

  const handleCopyBranch = async () => {
    if (!task?.branch) return
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(task.branch)
      }
      setCopiedBranch(true)
      setTimeout(() => setCopiedBranch(false), 1500)
      showToast({
        title: 'Branch copied',
        subTitle: task.branch,
        variant: 'info',
        duration: 1800,
      })
    } catch {
      showToast({
        title: 'Copy failed',
        subTitle: 'Clipboard permission is unavailable.',
        variant: 'error',
        duration: 2000,
      })
    }
  }

  const handleStatusChange = async (nextStatus: Status) => {
    if (!task || task.status === nextStatus) return
    try {
      setIsUpdatingStatus(true)
      const response: ApiResponse = await axiosInstance.put(
        `/project/task/${task.id}/status`,
        {
          status: nextStatus,
        }
      )
      if (response.success) {
        showToast({
          title: 'Task status updated',
          subTitle: 'The task status has been updated successfully.',
          variant: 'success',
          duration: 2000,
        })
        projectRefetch()
      }
    } catch {
      showToast({
        title: 'Failed to update task status',
        subTitle: 'An error occurred while updating the task status.',
        variant: 'error',
        duration: 2000,
      })
    } finally {
      setIsUpdatingStatus(false)
    }
  }

  const handleDeleteTask = async () => {
    if (!task) return
    try {
      setIsDeleting(true)
      const response: ApiResponse = await axiosInstance.delete(
        `/project/task/${task.id}`
      )
      if (response.success) {
        showToast({
          title: 'Task deleted',
          subTitle: 'Returning to project board.',
          variant: 'success',
          duration: 2000,
        })
        projectRefetch()
        router.push(`/dashboard/projects/${projectId}`)
      }
    } catch {
      showToast({
        title: 'Failed to delete task',
        subTitle: 'An error occurred while deleting the task.',
        variant: 'error',
        duration: 2000,
      })
    } finally {
      setIsDeleting(false)
    }
  }

  if (isLoading && !task) {
    return (
      <div className="p-4 sm:p-6 space-y-5 max-w-6xl mx-auto">
        <div className="h-8 w-64 rounded-lg bg-neutral-200/70 dark:bg-neutral-800 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <div className="h-44 rounded-xl bg-neutral-100 dark:bg-neutral-800/70 animate-pulse" />
            <div className="h-36 rounded-xl bg-neutral-100 dark:bg-neutral-800/70 animate-pulse" />
          </div>
          <div className="lg:col-span-4 h-72 rounded-xl bg-neutral-100 dark:bg-neutral-800/70 animate-pulse" />
        </div>
      </div>
    )
  }

  if (!task) {
    return (
      <div className="p-4 sm:p-6 max-w-3xl mx-auto">
        <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
          <CardContent className="flex flex-col items-center justify-center text-center py-14 px-4">
            <div className="w-11 h-11 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3">
              <FolderKanban className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
            </div>
            <h1 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              Task not found
            </h1>
            <p className="mt-1 text-xs text-muted-foreground max-w-sm">
              This task may have been deleted or moved from this project.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => router.push(`/dashboard/projects/${projectId}`)}
              className="mt-4 cursor-pointer"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to project</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentColumn =
    COLUMNS.find((col) => col.id === task.status) ?? COLUMNS[0]
  const subtasks = task.subtasks ?? []
  const completedSubtasks = subtasks.filter(
    (sub) => sub.status === 'completed'
  ).length
  const subtaskProgress =
    subtasks.length > 0
      ? Math.round((completedSubtasks / subtasks.length) * 100)
      : 0

  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => router.push(`/dashboard/projects/${projectId}`)}
            className="cursor-pointer shrink-0"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to board</span>
          </Button>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1 text-xs text-muted-foreground min-w-0"
          >
            <Link
              href="/dashboard/projects"
              className="hover:text-foreground transition-colors"
            >
              Projects
            </Link>
            <ChevronRight className="size-3.5 shrink-0" />
            <Link
              href={`/dashboard/projects/${projectId}`}
              className="hover:text-foreground transition-colors truncate max-w-36"
            >
              {ProjectData?.name || 'Project'}
            </Link>
            <ChevronRight className="size-3.5 shrink-0" />
            <span className="font-medium text-neutral-900 dark:text-neutral-100 truncate max-w-48">
              {task.name}
            </span>
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {task.branch && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyBranch}
              className="font-mono text-xs cursor-pointer"
            >
              <GitBranch className="size-3.5 text-muted-foreground" />
              <span>{task.branch}</span>
              {copiedBranch ? (
                <Check className="size-3.5 text-emerald-500" />
              ) : (
                <Copy className="size-3.5 text-muted-foreground" />
              )}
            </Button>
          )}
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={isDeleting}
            onClick={handleDeleteTask}
            className="cursor-pointer"
          >
            {isDeleting ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Trash2 className="size-3.5" />
            )}
            <span>Delete</span>
          </Button>
        </div>
      </div>

      {task.cover && (
        <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 max-h-64">
          <img
            src={task.cover}
            alt={task.name}
            className="h-64 w-full object-cover"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-5">
          <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  <span
                    className={cn(
                      'h-2 w-2 rounded-full',
                      currentColumn.dotClass
                    )}
                  />
                  {currentColumn.title}
                </span>
                {task.category && (
                  <span className="inline-flex items-center rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-xs font-medium text-neutral-600 dark:text-neutral-300">
                    {formatOptionLabel(task.category)}
                  </span>
                )}
                {task.type && (
                  <span className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                    {formatOptionLabel(task.type)}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                  {task.name}
                </h1>
                <p className="text-xs text-muted-foreground">
                  Created {formatDateValue(task.createdAt, "MMM d, yyyy 'at' h:mm a")}
                </p>
              </div>

              <div className="pt-3 border-t border-border/60 space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Description
                </h2>
                <div className="rounded-lg border border-border/70 bg-neutral-50/70 dark:bg-neutral-950/50 p-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap min-h-28">
                  {task.description?.trim()
                    ? task.description
                    : 'No description provided for this task.'}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
            <CardHeader className="px-5 py-4 border-b border-border/60 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold">Subtasks</CardTitle>
              <span className="text-xs text-muted-foreground tabular-nums">
                {completedSubtasks} of {subtasks.length} completed
              </span>
            </CardHeader>
            <CardContent className="p-5 space-y-3">
              {subtasks.length > 0 && (
                <div className="h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                  <div
                    style={{ width: `${subtaskProgress}%` }}
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  />
                </div>
              )}

              {subtasks.length === 0 ? (
                <p className="text-xs text-muted-foreground py-3 text-center">
                  No subtasks have been added to this task yet.
                </p>
              ) : (
                <div className="rounded-lg border border-border divide-y divide-border/60">
                  {subtasks.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CheckCircle2
                          className={cn(
                            'size-4 shrink-0',
                            sub.status === 'completed'
                              ? 'text-emerald-500'
                              : 'text-muted-foreground/50'
                          )}
                        />
                        <span
                          className={cn(
                            'truncate font-medium',
                            sub.status === 'completed' &&
                              'line-through text-muted-foreground'
                          )}
                        >
                          {sub.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-[11px] text-muted-foreground">
                          {formatOptionLabel(sub.status)}
                        </span>
                        <span className="text-xs font-medium">
                          {getPriorityLabel(sub.priority)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
            <CardHeader className="px-4 py-3.5 border-b border-border/60">
              <CardTitle className="text-sm font-semibold">
                Task Properties
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3 text-xs">
              <div className="space-y-1.5">
                <span className="text-[11px] font-medium text-muted-foreground">
                  Status
                </span>
                <Select
                  value={task.status}
                  disabled={isUpdatingStatus}
                  onValueChange={(value) => {
                    if (value) handleStatusChange(value as Status)
                  }}
                >
                  <SelectTrigger size="sm" className="w-full text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {COLUMNS.map((col) => (
                        <SelectItem key={col.id} value={col.id}>
                          <span className="flex items-center gap-2">
                            <span
                              className={cn('h-2 w-2 rounded-full', col.dotClass)}
                            />
                            <span>{col.title}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <dl className="divide-y divide-border/60 pt-1">
                <div className="flex items-center justify-between gap-2 py-2.5">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="size-3.5" />
                    <span>Priority</span>
                  </dt>
                  <dd className="font-medium text-neutral-900 dark:text-neutral-100">
                    {getPriorityLabel(task.priority)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 py-2.5">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Layers className="size-3.5" />
                    <span>Category</span>
                  </dt>
                  <dd className="font-medium text-neutral-900 dark:text-neutral-100">
                    {formatOptionLabel(task.category)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 py-2.5">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Tag className="size-3.5" />
                    <span>Type</span>
                  </dt>
                  <dd className="font-medium text-neutral-900 dark:text-neutral-100">
                    {formatOptionLabel(task.type)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 py-2.5">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="size-3.5" />
                    <span>Due Date</span>
                  </dt>
                  <dd className="font-medium tabular-nums text-neutral-900 dark:text-neutral-100">
                    {formatDateValue(task.dueDate, 'MMM d, yyyy')}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5">
                  <dt className="text-muted-foreground">Updated</dt>
                  <dd className="font-medium tabular-nums text-neutral-900 dark:text-neutral-100">
                    {formatDateValue(task.updatedAt, 'MMM d, yyyy')}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {ProjectData && (
            <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
              <CardHeader className="px-4 py-3.5 border-b border-border/60">
                <CardTitle className="text-sm font-semibold">Project</CardTitle>
              </CardHeader>
              <CardContent className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {ProjectData.name}
                  </p>
                  {ProjectData.client?.name && (
                    <p className="truncate text-xs text-muted-foreground">
                      Client: {ProjectData.client.name}
                    </p>
                  )}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => router.push(`/dashboard/projects/${projectId}`)}
                  className="shrink-0 cursor-pointer"
                >
                  Open
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
