'use client'

import React from 'react'
import { useDraggable } from '@dnd-kit/core'
import { Calendar, GitBranch, Loader2, Trash2 } from 'lucide-react'
import { ITask } from '@/store/project.store'
import { getPriorityLabel } from '../../add-project-modal'
import { Button } from '@/components/ui/button'
import { Card as CardUI, CardContent } from '@/components/ui/card'
import { formatOptionLabel, formatTaskDate } from './board-constants'
import { cn } from '@/lib/utils'

interface TaskCardContentProps {
  task: ITask
  onDelete?: (id: string) => void
  isOverlay?: boolean
  isDeleting?: boolean
}

export function TaskCardContent({
  task,
  onDelete,
  isOverlay = false,
  isDeleting = false,
}: TaskCardContentProps) {
  const dateInfo = formatTaskDate(task)
  console.log('task : ', task)
  return (
    <>
      {task.cover && (
        <img
          src={task.cover}
          alt={task.name}
          className="h-14 w-full shrink-0 object-cover border-b border-border/50"
        />
      )}

      <CardContent className="p-3.5 gap-2 w-full flex-1 min-h-0 justify-between">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              'text-sm font-medium text-neutral-900 dark:text-neutral-100 leading-snug',
              task.cover ? 'line-clamp-1' : 'line-clamp-2'
            )}
          >
            {task.name}
          </p>
          {!isOverlay && onDelete && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              disabled={isDeleting}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation()
                onDelete(task.id)
              }}
              className="shrink-0 -mt-0.5 -mr-1 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer"
            >
              {isDeleting ? (
                <Loader2 className="size-3 animate-spin" />
              ) : (
                <Trash2 className="size-3.5" />
              )}
            </Button>
          )}
        </div>

        {(task.category || task.type) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {task.category && (
              <span className="inline-flex items-center rounded-md bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 text-[10px] font-medium text-neutral-600 dark:text-neutral-300">
                {formatOptionLabel(task.category)}
              </span>
            )}
            {task.type && (
              <span className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.5 text-[10px] font-medium text-blue-700 dark:text-blue-400">
                {formatOptionLabel(task.type)}
              </span>
            )}
          </div>
        )}

        {task.branch && (
          <div className="flex items-center">
            <span className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-neutral-50 dark:bg-neutral-800/70 px-2 py-0.5 text-[11px] font-mono text-neutral-700 dark:text-neutral-300 max-w-full truncate">
              <GitBranch className="size-3 shrink-0 text-muted-foreground" />
              <span className="truncate">{task.branch}</span>
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/50 text-xs">
          <div className="flex items-center gap-1 text-muted-foreground tabular-nums">
            {dateInfo && (
              <>
                <Calendar className="size-3 shrink-0" />
                <span>
                  {dateInfo.isDue ? `Due ${dateInfo.label}` : dateInfo.label}
                </span>
              </>
            )}
          </div>
          <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
            {getPriorityLabel(task.priority)}
          </div>
        </div>
      </CardContent>
    </>
  )
}

interface TaskCardProps {
  task: ITask
  isDeleting: boolean
  onSelect: (task: ITask) => void
  onDelete: (id: string) => void
}

export function TaskCard({
  task,
  isDeleting,
  onSelect,
  onDelete,
}: TaskCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
  })

  return (
    <CardUI
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => onSelect(task)}
      className={cn(
        'group relative shrink-0 h-40 flex flex-col gap-0 py-0 overflow-hidden cursor-pointer active:cursor-grabbing touch-none border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs transition-all hover:border-blue-300 dark:hover:border-blue-700/70 hover:shadow-sm',
        isDragging && 'opacity-35 border-dashed shadow-none',
        isDeleting && 'opacity-60 pointer-events-none'
      )}
    >
      <TaskCardContent
        task={task}
        onDelete={onDelete}
        isDeleting={isDeleting}
      />
    </CardUI>
  )
}
