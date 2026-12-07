'use client'

import React, { useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { Loader2, Search, X } from 'lucide-react'
import { useParams } from 'next/navigation'
import { ITask } from '@/store/project.store'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useProjectById } from '@/hooks/useProject'
import { useToast } from '@/provider/toster-provider'
import { Input } from '@/components/ui/input'
import { Card as CardUI } from '@/components/ui/card'
import { COLUMNS, type Status } from './board-constants'
import { BoardColumn } from './board-column'
import { TaskCard, TaskCardContent } from './task-card'
import { TaskDetailsModal } from './task-details-modal'

export function Board({ tasks }: { tasks: ITask[] }) {
  const [isUpdating, setIsUpdating] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null)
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

  const selectedTask = useMemo(
    () => tasks.find((task) => task.id === selectedTaskId) ?? null,
    [tasks, selectedTaskId]
  )

  const updateTaskStatus = async (taskId: string, targetStatus: Status) => {
    try {
      setIsUpdating(true)
      const response: ApiResponse = await axiosInstance.put(
        `/project/task/${taskId}/status`,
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

  function handleDragStart({ active }: DragStartEvent) {
    setActiveTaskId(String(active.id))
  }

  async function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveTaskId(null)
    if (!over) return

    const targetStatus = over.id as Status
    const draggedTask = tasks.find((task) => task.id === String(active.id))
    if (draggedTask && draggedTask.status === targetStatus) return

    await updateTaskStatus(String(active.id), targetStatus)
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
        if (selectedTaskId === id) {
          setSelectedTaskId(null)
        }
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
            Drag tasks between stages or click any card to view full task details.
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
              <BoardColumn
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
                    onSelect={(clickedTask) => setSelectedTaskId(clickedTask.id)}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </BoardColumn>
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

      <TaskDetailsModal
        key={selectedTask?.id ?? 'none'}
        task={selectedTask}
        open={Boolean(selectedTask)}
        isUpdatingStatus={isUpdating}
        isDeleting={Boolean(selectedTask && deletingId === selectedTask.id)}
        onOpenChange={(open) => {
          if (!open) setSelectedTaskId(null)
        }}
        onStatusChange={updateTaskStatus}
        onDelete={handleDeleteTask}
      />
    </main>
  )
}

export default Board
