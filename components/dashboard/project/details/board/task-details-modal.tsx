'use client'

import React, { useState } from 'react'
import { format, isValid } from 'date-fns'
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  GitBranch,
  Layers,
  Loader2,
  Tag,
  Trash2,
} from 'lucide-react'
import { ITask } from '@/store/project.store'
import { getPriorityLabel } from '../../add-project-modal'
import { useToast } from '@/provider/toster-provider'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { COLUMNS, formatOptionLabel, Status } from './board-constants'
import { cn } from '@/lib/utils'

interface TaskDetailsModalProps {
  task: ITask | null
  open: boolean
  isUpdatingStatus: boolean
  isDeleting: boolean
  onOpenChange: (open: boolean) => void
  onStatusChange: (taskId: string, status: Status) => Promise<void>
  onDelete: (taskId: string) => Promise<void>
}

function formatDateValue(value: Date | string | undefined, pattern: string): string {
  if (!value) return 'Not set'
  const date = new Date(value)
  return isValid(date) ? format(date, pattern) : 'Not set'
}

export function TaskDetailsModal({
  task,
  open,
  isUpdatingStatus,
  isDeleting,
  onOpenChange,
  onStatusChange,
  onDelete,
}: TaskDetailsModalProps) {
  const [copiedBranch, setCopiedBranch] = useState(false)
  const { showToast } = useToast()

  if (!task) return null

  const currentColumn =
    COLUMNS.find((col) => col.id === task.status) ?? COLUMNS[0]

  const handleCopyBranch = async () => {
    if (!task.branch) return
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

  const completedSubtasks =
    task.subtasks?.filter((sub) => sub.status === 'completed').length ?? 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-w-7xl w-full p-0 gap-0 ">
        {task.cover && (
          <div className="h-44 w-full overflow-hidden border-b border-border bg-neutral-100 dark:bg-neutral-800">
            <img
              src={task.cover}
              alt={task.name}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 space-y-5">
          <DialogHeader className="space-y-2.5 pr-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700 dark:text-neutral-300">
                <span
                  className={cn('h-1.5 w-1.5 rounded-full', currentColumn.dotClass)}
                />
                {currentColumn.title}
              </span>
              {task.branch && (
                <button
                  type="button"
                  onClick={handleCopyBranch}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-neutral-50 dark:bg-neutral-800/70 px-2 py-0.5 text-[11px] font-mono text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <GitBranch className="size-3 text-muted-foreground" />
                  <span>{task.branch}</span>
                  {copiedBranch ? (
                    <Check className="size-3 text-emerald-500" />
                  ) : (
                    <Copy className="size-3 text-muted-foreground" />
                  )}
                </button>
              )}
            </div>

            <DialogTitle className="text-lg font-semibold leading-snug text-neutral-900 dark:text-neutral-100">
              {task.name}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Created {formatDateValue(task.createdAt, "MMM d, yyyy 'at' h:mm a")}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                  Description
                </span>
                <div className="rounded-lg border border-border bg-neutral-50/70 dark:bg-neutral-900/60 p-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 min-h-24 whitespace-pre-wrap">
                  {task.description?.trim()
                    ? task.description
                    : 'No description provided for this task.'}
                </div>
              </div>

              {task.subtasks && task.subtasks.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                      Subtasks
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                      {completedSubtasks} of {task.subtasks.length} completed
                    </span>
                  </div>
                  <div className="rounded-lg border border-border divide-y divide-border/60">
                    {task.subtasks.map((sub) => (
                      <div
                        key={sub.id}
                        className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <CheckCircle2
                            className={cn(
                              'size-3.5 shrink-0',
                              sub.status === 'completed'
                                ? 'text-emerald-500'
                                : 'text-muted-foreground/50'
                            )}
                          />
                          <span
                            className={cn(
                              'truncate',
                              sub.status === 'completed' &&
                                'line-through text-muted-foreground'
                            )}
                          >
                            {sub.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[11px] text-muted-foreground">
                          {getPriorityLabel(sub.priority)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="md:col-span-5 space-y-3 rounded-xl border border-border bg-neutral-50/60 dark:bg-neutral-900/50 p-3.5 text-xs">
              <div className="space-y-1.5">
                <span className="text-[11px] font-medium text-muted-foreground">
                  Status
                </span>
                <Select
                  value={task.status}
                  disabled={isUpdatingStatus}
                  onValueChange={(value) => {
                    if (value && value !== task.status) {
                      onStatusChange(task.id, value as Status)
                    }
                  }}
                >
                  <SelectTrigger size="sm" className="w-full bg-white dark:bg-neutral-900 text-xs">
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
                <div className="flex items-center justify-between gap-2 py-2">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="size-3.5" />
                    <span>Priority</span>
                  </dt>
                  <dd className="font-medium text-neutral-900 dark:text-neutral-100">
                    {getPriorityLabel(task.priority)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 py-2">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Layers className="size-3.5" />
                    <span>Category</span>
                  </dt>
                  <dd className="font-medium text-neutral-900 dark:text-neutral-100">
                    {formatOptionLabel(task.category)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 py-2">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Tag className="size-3.5" />
                    <span>Type</span>
                  </dt>
                  <dd className="font-medium text-neutral-900 dark:text-neutral-100">
                    {formatOptionLabel(task.type)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 py-2">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="size-3.5" />
                    <span>Due Date</span>
                  </dt>
                  <dd className="font-medium tabular-nums text-neutral-900 dark:text-neutral-100">
                    {formatDateValue(task.dueDate, 'MMM d, yyyy')}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2">
                  <dt className="text-muted-foreground">Updated</dt>
                  <dd className="font-medium tabular-nums text-neutral-900 dark:text-neutral-100">
                    {formatDateValue(task.updatedAt, 'MMM d, yyyy')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <DialogFooter className="flex flex-row items-center justify-between sm:justify-between border-t border-border/60 pt-4">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={isDeleting}
              onClick={async () => {
                await onDelete(task.id)
                onOpenChange(false)
              }}
              className="cursor-pointer"
            >
              {isDeleting ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Trash2 className="size-3.5" />
              )}
              <span>Delete Tasks</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
            >
              Close
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
