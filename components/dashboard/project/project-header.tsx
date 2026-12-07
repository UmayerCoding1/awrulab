'use client'

import React from 'react'
import { motion } from 'motion/react'
import { FolderKanban, Plus } from 'lucide-react'
import { PrimaryButton } from '@/components/primary-button'
import useProject from '@/hooks/useProject'
import { playSound } from '@/lib/sound'

interface ProjectHeaderProps {
  onAddProject?: () => void
}

export const ProjectHeader = ({ onAddProject }: ProjectHeaderProps) => {
  const { ProjectData } = useProject()
  const totalCount = Array.isArray(ProjectData) ? ProjectData.length : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60">
            <FolderKanban className="size-4" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Projects
          </h1>
          {totalCount > 0 && (
            <span className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-xs font-medium tabular-nums text-neutral-600 dark:text-neutral-300">
              {totalCount}
            </span>
          )}
        </div>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          Manage your projects, track progress, and collaborate with your team.
        </p>
      </div>

      <PrimaryButton
        className="h-10 min-h-10 rounded-lg text-sm shrink-0"
        childBtnStyleClass="rounded-lg px-4"
        onClick={() => {
          playSound('tap');
          onAddProject?.();
        }}
      >
        <Plus className="size-4" />
        <span>Add Project</span>
      </PrimaryButton>
    </motion.div>
  )
}
