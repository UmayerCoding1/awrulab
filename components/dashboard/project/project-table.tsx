'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { format, isValid } from 'date-fns'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  FolderOpen,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import useProject from '@/hooks/useProject'
import { IProject } from '.'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/sound'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useToast } from '@/provider/toster-provider'

type StatusFilter = 'all' | 'active' | 'inactive' | 'overdue'

const STATUS_FILTERS: { key: StatusFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'inactive', label: 'Inactive' },
  { key: 'overdue', label: 'Overdue' },
]

function getPriorityStyle(priority: string): string {
  switch (priority?.toLowerCase()) {
    case 'urgent':
    case 'highest':
    case 'high':
      return 'bg-rose-50 text-rose-700 ring-rose-200/70 dark:bg-rose-950/50 dark:text-rose-400 dark:ring-rose-800/60'
    case 'medium':
      return 'bg-amber-50 text-amber-700 ring-amber-200/70 dark:bg-amber-950/50 dark:text-amber-400 dark:ring-amber-800/60'
    case 'low':
    case 'lowest':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60'
    default:
      return 'bg-neutral-100 text-neutral-700 ring-neutral-200/80 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700'
  }
}

function getStatusStyle(status: string): string {
  switch (status?.toLowerCase()) {
    case 'active':
    case 'in progress':
      return 'bg-blue-50 text-blue-700 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60'
    case 'completed':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60'
    case 'inactive':
    case 'on hold':
      return 'bg-neutral-100 text-neutral-700 ring-neutral-200/80 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700'
    default:
      return 'bg-neutral-100 text-neutral-700 ring-neutral-200/80 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700'
  }
}

function formatSafeDate(value: Date | string | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  return isValid(date) ? format(date, 'MMM d, yyyy') : '—'
}

export function ProjectTable() {
  const router = useRouter()
  const { ProjectData, isLoading, projectRefetch } = useProject()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const { showToast } = useToast()
  const projectsList = useMemo<IProject[]>(
    () => (Array.isArray(ProjectData) ? ProjectData : []),
    [ProjectData]
  )

  const filterCounts = useMemo(
    () => ({
      all: projectsList.length,
      active: projectsList.filter((p) => p.status?.toLowerCase() === 'active')
        .length,
      inactive: projectsList.filter(
        (p) => p.status?.toLowerCase() === 'inactive'
      ).length,
      overdue: projectsList.filter((p) => p.isOverdue).length,
    }),
    [projectsList]
  )

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return projectsList.filter((project) => {
      const matchesStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'overdue'
            ? Boolean(project.isOverdue)
            : project.status?.toLowerCase() === statusFilter

      const matchesQuery = query
        ? project.name.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query) ||
        project.client?.name?.toLowerCase().includes(query) ||
        project.category?.toLowerCase().includes(query)
        : true

      return matchesStatus && matchesQuery
    })
  }, [projectsList, searchQuery, statusFilter])

  const handleProjectDelete = async (projectId: string) => {
    try {
      console.log('Deleting project:', projectId)
      if (!projectId) {
        console.error('Project ID is required')
        return
      }
      const response: ApiResponse = await axiosInstance.delete(`/project/${projectId}`);

      if (response.success) {
        showToast({ title: 'Project deleted successfully', subTitle: response.message || 'The project has been deleted.', duration: 1500, variant: 'success' });
        projectRefetch();
      }
    } catch (error) {
      showToast({ title: 'Failed to delete project', subTitle: 'An error occurred while deleting the project.', duration: 1500, variant: 'error' });
      console.error('Failed to delete project:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-border/60 flex items-center justify-between gap-4">
          <div className="h-8 w-64 rounded-lg bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
          <div className="h-8 w-56 rounded-lg bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
        </div>
        <div className="divide-y divide-border/60">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-4 py-3.5 gap-4 animate-pulse"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="h-9 w-9 rounded-lg bg-neutral-200/70 dark:bg-neutral-800" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-40 rounded bg-neutral-200/70 dark:bg-neutral-800" />
                  <div className="h-2.5 w-56 rounded bg-neutral-100 dark:bg-neutral-800" />
                </div>
              </div>
              <div className="h-5 w-20 rounded-full bg-neutral-100 dark:bg-neutral-800 hidden md:block" />
              <div className="h-5 w-16 rounded-full bg-neutral-100 dark:bg-neutral-800 hidden lg:block" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: 0.12, ease: 'easeOut' }}
      className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 border-b border-border/60 bg-neutral-50/60 dark:bg-neutral-900/50">
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTERS.map((filter) => {
            const isActive = statusFilter === filter.key
            const count = filterCounts[filter.key]
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => {
                  playSound('tap');
                  setStatusFilter(filter.key)
                }}
                className={cn(
                  'relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'text-primary-foreground'
                    : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-primary shadow-xs"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
                <span
                  className={cn(
                    'relative z-10 rounded-full px-1.5 py-0.5 text-[10px] leading-none font-semibold tabular-nums',
                    isActive
                      ? 'bg-white/20 text-primary-foreground'
                      : 'bg-neutral-200/70 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or clients..."
            className="h-8 pl-8 pr-7 text-xs bg-white dark:bg-neutral-900"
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

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-14 px-4">
          <div className="w-11 h-11 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3">
            <FolderOpen className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
          </div>
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            No matching projects
          </p>
          <p className="mt-1 text-xs text-muted-foreground max-w-64">
            {searchQuery || statusFilter !== 'all'
              ? 'Try clearing your search or switching the status filter.'
              : 'Create your first project to start tracking tasks and milestones.'}
          </p>
          {(searchQuery || statusFilter !== 'all') && (
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => {
                setSearchQuery('')
                setStatusFilter('all')
              }}
              className="mt-3 cursor-pointer"
            >
              Reset filters
            </Button>
          )}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="bg-neutral-50/50 dark:bg-neutral-900/40 hover:bg-neutral-50/50">
              <TableHead className="w-10 px-4"></TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground">
                Project
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground hidden md:table-cell">
                Client
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground hidden lg:table-cell">
                Progress
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground hidden xl:table-cell">
                Timeline
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground hidden sm:table-cell">
                Priority
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="text-right px-4 text-xs font-semibold text-muted-foreground">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProjects.map((project, index) => {
              const progressPct =
                project.totalTasks > 0
                  ? Math.round(
                    (project.completedTasks / project.totalTasks) * 100
                  )
                  : 0

              return (
                <motion.tr
                  key={project.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(index * 0.03, 0.24),
                  }}
                  onClick={() =>
                    router.push(`/dashboard/projects/${project.id}`)
                  }
                  className="group border-b transition-colors hover:bg-neutral-50/80 dark:hover:bg-neutral-800/40 cursor-pointer"
                >
                  <TableCell
                    className="px-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={
                        project.isPinned
                          ? '/assets/icons/pin.svg'
                          : '/assets/icons/unpin.svg'
                      }
                      alt={project.isPinned ? 'Pinned' : 'Unpinned'}
                      width={14}
                      height={14}
                      className="cursor-pointer rotate-90 opacity-75 hover:opacity-100 transition-opacity"
                    />
                  </TableCell>

                  <TableCell className="py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-neutral-100 dark:bg-neutral-800 overflow-hidden text-xs font-semibold text-neutral-700 dark:text-neutral-200">
                        {project.thumbnail ? (
                          <img
                            src={project.thumbnail}
                            alt={project.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          project.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100 max-w-48 sm:max-w-xs">
                            {project.name}
                          </p>
                          <span className="hidden sm:inline-flex items-center rounded-md bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 text-[10px] font-medium capitalize text-neutral-600 dark:text-neutral-300">
                            {project.category}
                          </span>
                        </div>
                        {project.description && (
                          <p className="text-xs text-muted-foreground truncate max-w-52 sm:max-w-xs">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="hidden md:table-cell">
                    {project.client ? (
                      <div className="flex items-center gap-2">
                        <Avatar className="size-6">
                          <AvatarImage src={project.client.avatar} />
                          <AvatarFallback className="text-[10px]">
                            {project.client.name?.charAt(0) || 'C'}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300 truncate max-w-32">
                          {project.client.name}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>

                  <TableCell className="hidden lg:table-cell">
                    <div className="w-28 space-y-1">
                      <div className="flex items-center justify-between text-[11px] tabular-nums">
                        <span className="text-muted-foreground">
                          {project.completedTasks}/{project.totalTasks}
                        </span>
                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          {progressPct}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                        <div
                          style={{ width: `${progressPct}%` }}
                          className="h-full rounded-full bg-primary transition-all duration-300"
                        />
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="hidden xl:table-cell text-xs text-muted-foreground tabular-nums">
                    {formatSafeDate(project.startDate)} –{' '}
                    {formatSafeDate(project.endDate)}
                  </TableCell>

                  <TableCell className="hidden sm:table-cell">
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ring-1',
                        getPriorityStyle(project.priority)
                      )}
                    >
                      {project.priority}
                    </span>
                  </TableCell>

                  <TableCell>
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ring-1',
                        getStatusStyle(project.status)
                      )}
                    >
                      {project.status}
                    </span>
                  </TableCell>

                  <TableCell
                    className="text-right px-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center justify-end gap-1">
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        aria-label={`Open ${project.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-foreground transition-colors"
                      >
                        <ArrowUpRight className="size-4" />
                      </Link>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleProjectDelete(project.id)
                        }}
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`Delete ${project.name}`}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </motion.tr>
              )
            })}
          </TableBody>
        </Table>
      )}
    </motion.div>
  )
}
