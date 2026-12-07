'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { format, isValid } from 'date-fns'
import {
  Calendar,
  GitBranch,
  Loader2,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { useParams } from 'next/navigation'
import { ITask } from '@/store/project.store'
import { DatePicker, getPriorityLabel } from '../add-project-modal'
import { generateBranch } from '..'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useProjectById } from '@/hooks/useProject'
import { useToast } from '@/provider/toster-provider'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Card as CardUI, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const COLUMNS = [
  {
    id: 'todo',
    title: 'To Do',
    dotClass: 'bg-orange-500',
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    dotClass: 'bg-blue-500',
  },
  {
    id: 'in_review',
    title: 'In Review',
    dotClass: 'bg-purple-500',
  },
  {
    id: 'completed',
    title: 'Completed',
    dotClass: 'bg-emerald-500',
  },
] as const

type Status = (typeof COLUMNS)[number]['id']

const TASK_CATEGORIES = [
  'design',
  'frontend',
  'backend',
  'api',
  'database',
  'ai_agent',
  'automation',
  'integration',
  'testing',
  'deployment',
  'documentation',
] as const

const TASK_TYPES = [
  'feature',
  'bug',
  'improvement',
  'research',
  'maintenance',
] as const

const TASK_PRIORITIES = [
  'lowest',
  'low',
  'medium',
  'high',
  'highest',
  'urgent',
] as const

const SPECIAL_LABELS: Record<string, string> = {
  api: 'API',
  ai_agent: 'AI Agent',
}

function formatOptionLabel(value: string): string {
  if (SPECIAL_LABELS[value]) return SPECIAL_LABELS[value]
  return value
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function formatTaskDate(task: ITask): { label: string; isDue: boolean } | null {
  const raw = task.dueDate ?? task.createdAt
  if (!raw) return null
  const date = new Date(raw)
  if (!isValid(date)) return null
  return {
    label: format(date, 'MMM d'),
    isDue: Boolean(task.dueDate),
  }
}

interface TaskCardContentProps {
  task: ITask
  onDelete?: (id: string) => void
  isOverlay?: boolean
  isDeleting?: boolean
}

function TaskCardContent({
  task,
  onDelete,
  isOverlay = false,
  isDeleting = false,
}: TaskCardContentProps) {
  const dateInfo = formatTaskDate(task)

  return (
    <>
      {task.cover && (
        <img
          src={task.cover}
          alt={task.name}
          className="h-32 w-full object-cover border-b border-border/50"
        />
      )}

      <CardContent className="p-3.5 gap-2.5 w-full">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 leading-snug line-clamp-2">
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

function TaskCard({
  task,
  onDelete,
  isDeleting,
}: {
  task: ITask
  onDelete: (id: string) => void
  isDeleting: boolean
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
  })

  return (
    <CardUI
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        'group relative flex flex-col gap-0 py-0 cursor-grab active:cursor-grabbing touch-none border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs transition-all hover:border-neutral-300 dark:hover:border-neutral-700',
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

interface ColumnProps {
  id: Status
  title: string
  dotClass: string
  itemCount: number
  children: React.ReactNode
  projectId: string
  allTasks: ITask[]
  onRefresh: () => void
}

function Column({
  id,
  title,
  dotClass,
  itemCount,
  children,
  projectId,
  allTasks,
  onRefresh,
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id })
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [taskFormData, setTaskFormData] = useState<{
    name: string
    category: string
    priority: string
    type: string
    dueDate: Date | undefined
  }>({
    name: '',
    category: '',
    priority: '',
    type: '',
    dueDate: undefined,
  })
  const formRef = useRef<HTMLDivElement>(null)
  const { showToast } = useToast()

  const handleTaskFormChange = (
    field: keyof typeof taskFormData,
    value: string | Date | undefined
  ) => {
    setTaskFormData((prev) => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setTaskFormData({
      name: '',
      category: '',
      priority: '',
      type: '',
      dueDate: undefined,
    })
    setIsAddingTask(false)
  }

  const handleAddTask = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    if (
      !taskFormData.name.trim() ||
      !taskFormData.category ||
      !taskFormData.priority ||
      !taskFormData.type
    ) {
      showToast({
        title: 'Please fill all fields',
        subTitle: 'Title, category, type, and priority are required.',
        variant: 'error',
        duration: 2000,
      })
      return
    }

    const branch = generateBranch(
      taskFormData.type,
      taskFormData.name,
      allTasks
    )

    if (!branch) {
      showToast({
        title: 'Failed to generate branch',
        subTitle: 'Could not generate a branch name for this task.',
        variant: 'error',
        duration: 2000,
      })
      return
    }

    if (!projectId) {
      showToast({
        title: 'Project ID is required',
        subTitle: 'Missing project identifier.',
        variant: 'error',
        duration: 2000,
      })
      return
    }

    try {
      setIsSubmitting(true)
      const taskData = {
        ...taskFormData,
        name: taskFormData.name.trim(),
        status: id,
        projectId,
        branch,
      }

      const response: ApiResponse<ITask> = await axiosInstance.post(
        '/project/task',
        taskData
      )
      if (response.success) {
        showToast({
          title: 'Task created successfully',
          subTitle: 'Task has been added to the board.',
          variant: 'success',
          duration: 2000,
        })
        onRefresh()
        resetForm()
      }
    } catch {
      showToast({
        title: 'Failed to create task',
        subTitle: 'An error occurred while creating the task.',
        variant: 'error',
        duration: 2000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    if (!isAddingTask) return

    const handleClickOutside = (event: MouseEvent) => {
      if (isDatePickerOpen) return
      const target = event.target as HTMLElement | null
      if (
        target?.closest(
          '[data-slot="select-content"], [data-slot="popover-content"]'
        )
      ) {
        return
      }
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setIsAddingTask(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isAddingTask, isDatePickerOpen])

  return (
    <section
      ref={setNodeRef}
      className={cn(
        'flex flex-col min-w-72 flex-1 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 transition-colors',
        isOver &&
          'border-primary/50 bg-primary/5 dark:bg-primary/10 ring-1 ring-primary/20'
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-3 border-b border-border/50">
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

      <div className="flex flex-col gap-2.5 p-3 max-h-[calc(100vh-19rem)] min-h-40 overflow-y-auto scrollbar-hide">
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
          <div
            ref={formRef}
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-sm flex flex-col gap-2.5"
          >
            <Input
              placeholder="What needs to be done?"
              autoFocus
              value={taskFormData.name}
              onChange={(e) => handleTaskFormChange('name', e.target.value)}
              className="h-8 text-xs"
              required
            />

            <div className="grid grid-cols-2 gap-2">
              <Select
                value={taskFormData.category}
                onValueChange={(value) =>
                  handleTaskFormChange('category', value as string)
                }
              >
                <SelectTrigger size="sm" className="w-full text-xs">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent onPointerDown={(e) => e.preventDefault()}>
                  <SelectGroup>
                    {TASK_CATEGORIES.map((v) => (
                      <SelectItem key={v} value={v}>
                        {formatOptionLabel(v)}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <Select
                value={taskFormData.type}
                onValueChange={(value) =>
                  handleTaskFormChange('type', value as string)
                }
              >
                <SelectTrigger size="sm" className="w-full text-xs">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent onPointerDown={(e) => e.preventDefault()}>
                  <SelectGroup>
                    {TASK_TYPES.map((v) => (
                      <SelectItem key={v} value={v}>
                        {formatOptionLabel(v)}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Select
                value={taskFormData.priority}
                onValueChange={(value) =>
                  handleTaskFormChange('priority', value as string)
                }
              >
                <SelectTrigger size="sm" className="w-full text-xs">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent onPointerDown={(e) => e.preventDefault()}>
                  <SelectGroup>
                    {TASK_PRIORITIES.map((v) => (
                      <SelectItem key={v} value={v}>
                        {formatOptionLabel(v)}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <DatePicker
                value={
                  taskFormData.dueDate
                    ? new Date(taskFormData.dueDate)
                    : undefined
                }
                onChange={(date) => handleTaskFormChange('dueDate', date)}
                open={isDatePickerOpen}
                onOpenChange={setIsDatePickerOpen}
                placeholder="Due date"
                className="text-xs px-2.5"
              />
            </div>

            <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-border/50">
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={resetForm}
                disabled={isSubmitting}
                className="cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="xs"
                onClick={handleAddTask}
                disabled={isSubmitting}
                className="cursor-pointer"
              >
                {isSubmitting && <Loader2 className="size-3 animate-spin" />}
                <span>Add task</span>
              </Button>
            </div>
          </div>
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

const Board = ({ tasks }: { tasks: ITask[] }) => {
  const [isUpdating, setIsUpdating] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor)
  )
  const params = useParams()
  const projectId = params.id as string
  const { projectRefetch } = useProjectById(projectId)
  const { showToast } = useToast()

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return tasks
    return tasks.filter(
      (task) =>
        task.name.toLowerCase().includes(query) ||
        task.branch?.toLowerCase().includes(query) ||
        task.category?.toLowerCase().includes(query) ||
        task.type?.toLowerCase().includes(query)
    )
  }, [tasks, searchQuery])

  const activeTask = useMemo(
    () => tasks.find((task) => task.id === activeTaskId) ?? null,
    [tasks, activeTaskId]
  )

  function handleDragStart({ active }: DragStartEvent) {
    setActiveTaskId(String(active.id))
  }

  async function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveTaskId(null)
    if (!over) return

    const targetStatus = over.id as Status
    const draggedTask = tasks.find((task) => task.id === String(active.id))
    if (draggedTask && draggedTask.status === targetStatus) return

    try {
      setIsUpdating(true)
      const response: ApiResponse = await axiosInstance.put(
        `/project/task/${active.id}/status`,
        {
          status: targetStatus,
        }
      )

      if (response.success) {
        showToast({
          title: 'Task status updated successfully',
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
      setIsUpdating(false)
    }
  }

  const handleDeleteTask = async (id: string) => {
    try {
      setDeletingId(id)
      const response: ApiResponse = await axiosInstance.delete(
        `/project/task/${id}`
      )

      if (response.success) {
        showToast({
          title: 'Task deleted successfully',
          subTitle: 'The task has been deleted successfully.',
          variant: 'success',
          duration: 2000,
        })
        projectRefetch()
      }
    } catch {
      showToast({
        title: 'Failed to delete task',
        subTitle: 'An error occurred while deleting the task.',
        variant: 'error',
        duration: 2000,
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="space-y-5 p-4 sm:p-6 bg-background">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              Project board
            </h2>
            <span className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-[11px] font-medium tabular-nums text-neutral-600 dark:text-neutral-300">
              {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
            </span>
            {isUpdating && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">
                <Loader2 className="size-3 animate-spin" />
                Updating
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Drag tasks between stages or add new work items directly to any column.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter tasks or branches..."
            className="h-8 pl-8 pr-7 text-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      <DndContext
        id="kanban"
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveTaskId(null)}
      >
        <div className="flex gap-4 overflow-x-auto pb-2 items-start">
          {COLUMNS.map((col) => {
            const items = filteredTasks.filter((t) => t.status === col.id)
            return (
              <Column
                key={col.id}
                id={col.id}
                title={col.title}
                dotClass={col.dotClass}
                itemCount={items.length}
                projectId={projectId}
                allTasks={tasks}
                onRefresh={projectRefetch}
              >
                {items.map((task: ITask) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isDeleting={deletingId === task.id}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </Column>
            )
          })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <CardUI className="flex flex-col gap-0 py-0 border border-primary/40 bg-white dark:bg-neutral-900 shadow-lg ring-1 ring-primary/20 rotate-1 cursor-grabbing">
              <TaskCardContent task={activeTask} isOverlay />
            </CardUI>
          ) : null}
        </DragOverlay>
      </DndContext>
    </main>
  )
}

export default Board
