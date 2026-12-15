'use client'

import React, { Activity, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format, isValid, set } from 'date-fns'
import {
  ArrowLeft,
  CheckIcon,
  CornerDownLeft,
  Ellipsis,
  FolderKanban,
  Loader2,
  Plus,
  X,
} from 'lucide-react'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useProjectById } from '@/hooks/useProject'
import { ProjectPriority, useProjectStore } from '@/store/project.store'
import { useToast } from '@/provider/toster-provider'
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
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ISubTask } from '../..'
import { PrimaryButton } from '@/components/primary-button'
import { DatePicker } from '../../add-project-modal'
import { COLUMNS, formatOptionLabel } from './board-constants'
import SubTaskTable from './sub-task-table'

enum TaskStatus {
  todo = 'todo',
  in_progress = 'in_progress',
  in_review = 'in_review',
  completed = 'completed',
}

enum TaskPriority {
  low = 'low',
  medium = 'medium',
  high = 'high',
  urgent = 'urgent',
}

const TASK_PRIORITY_OPTIONS = Object.values(TaskPriority)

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


  const [subTasks, setSubTasks] = useState<ISubTask[]>([]);
  const [subTaskModalInfo, setSubTaskModalInfo] = useState<{ action: boolean; actionType: 'table' | 'button' }>({ action: false, actionType: 'table' });
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newSubTaskName, setNewSubTaskName] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [isAddingSubTask, setIsAddingSubTask] = useState(false);


  const nameEditRef = useRef<HTMLDivElement>(null);
  const descriptionEditRef = useRef<HTMLDivElement>(null);

  const task = useMemo(() => {
    const storeMatch = tasks.find((item) => item.id === taskId)
    if (storeMatch) return storeMatch
    const projectTasks = ProjectData?.tasks as typeof tasks | undefined
    return projectTasks?.find((item) => item.id === taskId) ?? null
  }, [ProjectData, taskId, tasks]);
  const [taskData, setTaskData] = useState(task);



  useEffect(() => {
    setTaskData(task)
  }, [task])




  const handleCancelName = () => {
    setTaskData((prev) => ({
      ...prev!,
      name: task?.name || ''
    }))
    setIsEditingName(false);
    setNewTaskName('');
  }

  const handleCancelDescription = () => {
    setTaskData((prev) => ({
      ...prev!,
      description: task?.description || ''
    }))
    setIsEditingDescription(false);
    setNewTaskDescription('');
  }

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        nameEditRef.current &&
        !nameEditRef.current.contains(event.target as Node)
      ) {
        handleCancelName()
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [task]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        descriptionEditRef.current &&
        !descriptionEditRef.current.contains(event.target as Node)
      ) {
        handleCancelDescription()
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [task]);

  useEffect(() => {
    const handleGetSubData = async () => {
      try {
        const response: ApiResponse = await axiosInstance.get(`/project/task/${taskId}/subtasks`);

        if (response.success) {
          setSubTasks(response.data);
        }
      } catch (error) {
        console.error('Error fetching subtasks:', error);
      }
    }
    handleGetSubData()
  }, [taskData])


  const handleStatusChange = async (nextStatus: TaskStatus) => {
    const previousStatus = taskData?.status
    setTaskData((prev) => (prev ? { ...prev, status: nextStatus } : prev))

    try {
      const response: ApiResponse = await axiosInstance.put(
        `/project/task/${taskId}/status`,
        {
          status: nextStatus,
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
      setTaskData((prev) =>
        prev ? { ...prev, status: previousStatus ?? prev.status } : prev
      )
      showToast({
        title: 'Failed to update task status',
        subTitle: 'An error occurred while updating the task status.',
        variant: 'error',
        duration: 2000,
      })
    }
  }

  const handleTaskEdit = async (actionType: 'name' | 'description') => {
    if (actionType === 'name') {
      if (!newTaskName) return;
      const response: ApiResponse = await axiosInstance.put(`/project/task/${taskId}`, {
        name: newTaskName,
      });

      if (response.success) {
        setTaskData((prev) => ({ ...prev!, name: newTaskName }));
        setIsEditingName(false);
        setNewTaskName('');
      }
    } else {
      if (!newTaskDescription) return;
      const response: ApiResponse = await axiosInstance.put(`/project/task/${taskId}`, {
        description: newTaskDescription,
      });

      if (response.success) {
        setTaskData((prev) => ({ ...prev!, description: newTaskDescription }));
        setIsEditingDescription(false);
        setNewTaskDescription('');
      }
    }
  }

  const handleAddSubTask = async () => {
    try {
      setIsAddingSubTask(true);
      const response: ApiResponse = await axiosInstance.post(`/project/task/${taskId}/subtask`, {
        name: newSubTaskName,
      });

      if (response.success) {
        setSubTasks((prev) => [...prev, response.data]);
        setNewSubTaskName('');
        setSubTaskModalInfo({ action: false, actionType: 'button' });

      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsAddingSubTask(false);
    }
  }

  const selectedStatus = COLUMNS.find((col) => col.id === taskData?.status)

  if (isLoading && !taskData) {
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


  return (
    <div >

      {subTaskModalInfo.action && (
        <div onClick={() => setSubTaskModalInfo({ action: false, actionType: 'button' })} className="fixed inset-0 bg-black/20 z-50"></div>
      )}
      {taskData?.cover && (
        <img
          src={taskData.cover}
          alt="Task details"
          className="w-full h-48 object-cover"
        />
      )}

      <div className="px-8 py-2 flex gap-4">

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href={`/dashboard/projects/${projectId}`} className="border-2 border-amber-300 w-8 h-8 rounded-lg cursor-pointer">
                {ProjectData?.thumbnail ? (
                  <Image
                    src={ProjectData?.thumbnail}
                    alt="Logo"
                    width={100}
                    height={100}
                    className="object-cover w-full h-full rounded-lg"
                  />
                ) : (
                  <div className="w-full h-full  rounded-lg flex items-center justify-center">
                    <span className="text-neutral-500 dark:text-neutral-400 text-xs font-bold">{ProjectData?.name?.charAt(0).toUpperCase()}</span>
                  </div>
                )}
              </Link>
              <Link href={`/dashboard/projects/${projectId}`} className='text-sm hover:underline'>{ProjectData?.name}</Link>
            </div>

            <div className="">
              <Ellipsis size={14} className="cursor-pointer" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative" ref={nameEditRef}>
              {isEditingName ? (
                <Input
                  value={taskData?.name}
                  onClick={() => setIsEditingName(true)}
                  onChange={(e) => {
                    setTaskData((prev) => ({
                      ...prev!,
                      name: e.target.value
                    }))
                    setNewTaskName(e.target.value)
                  }}
                  placeholder="Task name"
                  className={cn(
                    "border font-bold text-xl bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none h-10",
                    isEditingName
                      ? "border-blue-500 hover:bg-transparent"
                      : "border-transparent hover:bg-neutral-200"
                  )}
                />
              ) : (
                <h1 onClick={() => setIsEditingName(true)} className="font-bold text-xl cursor-pointer hover:bg-neutral-200 px-2 py-1 rounded">{taskData?.name}</h1>
              )}


              {isEditingName && (
                <div className="flex items-center gap-1 absolute -bottom-6 right-0">
                  <CheckIcon onClick={() => handleTaskEdit('name')} size={18} className="border shadow-sm rounded-md p-1 bg-white cursor-pointer" />
                  <X onClick={handleCancelName} size={18} className="border shadow-sm rounded-md p-1 bg-white cursor-pointer" />
                </div>
              )}

            </div>


            <div className="relative" ref={descriptionEditRef}>
              <p className="font-medium">Description</p>
              {isEditingDescription ? (
                <Textarea
                  value={taskData?.description}
                  onChange={(e) => {
                    setTaskData((prev) => ({
                      ...prev!,
                      description: e.target.value
                    }))
                    setNewTaskDescription(e.target.value)
                  }}
                  placeholder="Task description"
                  className="border   bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none h-10"
                />
              ) : (
                <p onClick={() => setIsEditingDescription(true)} className="text-gray-500 text-sm cursor-pointer hover:bg-neutral-200 px-2 py-1 rounded">{taskData?.description || 'No description'}</p>
              )}

              {isEditingDescription && (
                <div className="flex items-center gap-1 absolute -bottom-6 right-0">
                  <CheckIcon onClick={() => handleTaskEdit('description')} size={18} className="border shadow-sm rounded-md p-1 bg-white cursor-pointer" />
                  <X onClick={() => setIsEditingDescription(false)} size={18} className="border shadow-sm rounded-md p-1 bg-white cursor-pointer" />
                </div>
              )}
            </div>

            <div className="space-y-2 relative">
              <div className="flex items-center justify-between">
                <p>Subtasks</p>
                {subTasks.length !== 0 && <Plus size={16} onClick={() => setSubTaskModalInfo({ action: !subTaskModalInfo.action, actionType: 'table' })} className="cursor-pointer mt-1 text-neutral-500 hover:text-neutral-700 transition-colors" />}
              </div>
              {subTasks.length === 0 ? (
                <>
                  <Button
                    onClick={() => setSubTaskModalInfo({ action: !subTaskModalInfo.action, actionType: 'button' })}
                    variant='outline'
                    className='min-h-8 h-8 text-neutral-500 hover:text-neutral-700 cursor-pointer '
                  >
                    <Plus size={16} /> Add Subtask
                  </Button>
                </>
              ) : (
                <SubTaskTable tasks={subTasks} setSubTasks={setSubTasks} />
              )}

              <Activity mode={subTaskModalInfo.action ? 'visible' : 'hidden'}>
                <div className={cn(
                  "w-150 h-14 bg-white shadow-lg border border-neutral-200 rounded-md absolute  z-999 flex items-center gap-2 ",
                  subTaskModalInfo.actionType === 'button' && 'left-0',
                  subTaskModalInfo.actionType === 'table' && 'right-0 top-8'
                )}>
                  <Input
                    value={newSubTaskName}
                    onChange={(e) => setNewSubTaskName(e.target.value)}
                    placeholder="Subtask name"
                    autoComplete="off"
                    className="flex-1 pr-8 h-full border border-transparent shadow-none focus-visible:border-blue-500 focus-visible:ring-0 focus-visible:ring-offset-0" />

                  <div className={cn(
                    'absolute right-0 mx-1.5 p-2 rounded-lg',
                    newSubTaskName ? 'bg-blue-500 cursor-pointer' : 'bg-neutral-200 cursor-not-allowed'
                  )}
                    onClick={() => {
                      if (newSubTaskName) {
                        handleAddSubTask();
                      }
                    }}
                  >
                    {isAddingSubTask ? (
                      <Loader2 size={16} className="animate-spin" color={newSubTaskName ? 'white' : '#6b7280'} />
                    ) : (
                      <CornerDownLeft size={16} color={newSubTaskName ? 'white' : '#6b7280'} />
                    )}
                  </div>
                </div>
              </Activity>
            </div>
          </div>
        </div>

        <div className="w-120 shrink-0 space-y-4 p-4">
          <Select
            value={taskData?.status ?? ''}
            onValueChange={(value) => handleStatusChange(value as TaskStatus)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select status">
                {selectedStatus ? (
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        'size-2 rounded-full',
                        selectedStatus.dotClass
                      )}
                    />
                    {selectedStatus.title}
                  </span>
                ) : (
                  'Select status'
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {COLUMNS.map((col) => (
                  <SelectItem key={col.id} value={col.id}>
                    <span className="flex items-center gap-2">
                      <span
                        className={cn('size-2 rounded-full', col.dotClass)}
                      />
                      {col.title}
                    </span>
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Card size="sm">
            <CardHeader className="border-b">
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="grid grid-cols-3 items-center gap-2">
                <span className="text-sm text-muted-foreground">Category</span>
                <div className="col-span-2">
                  <span className="inline-flex items-center rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    {taskData?.category
                      ? formatOptionLabel(taskData.category)
                      : 'Not set'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 items-center gap-2">
                <span className="text-sm text-muted-foreground">Priority</span>
                <div className="col-span-2">
                  <Select
                    value={taskData?.priority ?? ''}
                    onValueChange={(value) =>
                      setTaskData((prev) =>
                        prev
                          ? { ...prev, priority: value as ProjectPriority }
                          : prev
                      )
                    }
                  >
                    <SelectTrigger size="sm" className="w-full">
                      <SelectValue placeholder="Select priority">
                        {taskData?.priority
                          ? formatOptionLabel(taskData.priority)
                          : 'Select priority'}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {TASK_PRIORITY_OPTIONS.map((priority) => (
                          <SelectItem key={priority} value={priority}>
                            {formatOptionLabel(priority)}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 items-center gap-2">
                <span className="text-sm text-muted-foreground">Due Date</span>
                <div className="col-span-2">
                  <DatePicker
                    value={
                      taskData?.dueDate && isValid(new Date(taskData.dueDate))
                        ? new Date(taskData.dueDate)
                        : undefined
                    }
                    onChange={(date) =>
                      setTaskData((prev) =>
                        prev ? { ...prev, dueDate: date as Date } : prev
                      )
                    }
                    placeholder="Select due date"
                    className="text-xs px-2.5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
