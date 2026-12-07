'use client'

import React, { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { Plus } from 'lucide-react'
import { ITask } from '@/store/project.store'
import { Button } from '@/components/ui/button'
import { AddTaskForm } from './add-task-form'
import type { Status } from './board-constants'
import { cn } from '@/lib/utils'

interface BoardColumnProps {
  id: Status
  title: string
  dotClass: string
  itemCount: number
  children: React.ReactNode
  projectId: string
  allTasks: ITask[]
  onRefresh: () => void
}

export function BoardColumn({
  id,
  title,
  dotClass,
  itemCount,
  children,
  projectId,
  allTasks,
  onRefresh,
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id })
  const [isAddingTask, setIsAddingTask] = useState(false)

  return (
    <section
      ref={setNodeRef}
      className={cn(
        'flex flex-col min-w-72 h-125 flex-1 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 transition-colors overflow-hidden',
        isOver &&
          'border-primary/50 bg-primary/5 dark:bg-primary/10 ring-1 ring-primary/20'
      )}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 px-3.5 py-3 border-b border-border/50">
        <div className="flex items-center gap-2 min-w-0">
          <span className={cn('h-2 w-2 rounded-full shrink-0', dotClass)} />
          <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 truncate">
            {title}
          </h3>
          <span className="inline-flex items-center justify-center rounded-full bg-neutral-200/70 dark:bg-neutral-800 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-neutral-600 dark:text-neutral-300">
            {itemCount}
          </span>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() => setIsAddingTask(true)}
          className="text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <Plus className="size-3.5" />
        </Button>
      </div>

      <div className="flex flex-1 min-h-0 flex-col gap-2.5 p-3 overflow-y-scroll scrollbar-hide">
        {itemCount === 0 && !isAddingTask ? (
          <div className="rounded-lg border border-dashed border-neutral-200 dark:border-neutral-800 py-8 px-3 text-center">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              No tasks in {title}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Drag a card here or add a new task below.
            </p>
          </div>
        ) : (
          children
        )}

        {isAddingTask ? (
          <AddTaskForm
            status={id}
            projectId={projectId}
            allTasks={allTasks}
            onRefresh={onRefresh}
            onClose={() => setIsAddingTask(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsAddingTask(true)}
            className="flex items-center justify-center gap-1.5 w-full rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 py-2 px-3 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-white dark:hover:bg-neutral-900/80 transition-colors cursor-pointer"
          >
            <Plus className="size-3.5" />
            <span>Add task</span>
          </button>
        )}
      </div>
    </section>
  )
}
