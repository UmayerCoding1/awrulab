'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { ITask } from '@/store/project.store'
import { DatePicker } from '../../add-project-modal'
import { generateBranch } from '../..'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useToast } from '@/provider/toster-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  formatOptionLabel,
  Status,
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_TYPES,
} from './board-constants'

interface AddTaskFormProps {
  status: Status
  projectId: string
  allTasks: ITask[]
  onRefresh: () => void
  onClose: () => void
}

export function AddTaskForm({
  status,
  projectId,
  allTasks,
  onRefresh,
  onClose,
}: AddTaskFormProps) {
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
        status,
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
        onClose()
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
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isDatePickerOpen, onClose])

  return (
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
            taskFormData.dueDate ? new Date(taskFormData.dueDate) : undefined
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
          onClick={onClose}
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
  )
}
