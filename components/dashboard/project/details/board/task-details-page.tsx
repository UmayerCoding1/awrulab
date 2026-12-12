'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format, isValid } from 'date-fns'
import {
  ArrowLeft,
  CheckIcon,
  Ellipsis,
  FolderKanban,
  X,
} from 'lucide-react'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useProjectById } from '@/hooks/useProject'
import { useProjectStore } from '@/store/project.store'
import { useToast } from '@/provider/toster-provider'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { Input } from '@/components/ui/input'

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


  const [isEditingName, setIsEditingName] = useState(false);

  const nameEditRef = useRef<HTMLDivElement>(null)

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


  const handleCancelName = () => {
    setTaskData((prev) => ({
      ...prev!,
      name: task.name
    }))
    setIsEditingName(false)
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
  }, [task])


  return (
    <div >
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

          <div className="">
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
                  <CheckIcon size={18} className="border shadow-sm rounded-md p-1 bg-white cursor-pointer" />
                  <X onClick={handleCancelName} size={18} className="border shadow-sm rounded-md p-1 bg-white cursor-pointer" />
                </div>
              )}

            </div>
          </div>
        </div>

        <div className="w-120 border h-10">
          {task.name}
        </div>
      </div>
    </div>
  )
}
