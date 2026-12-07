'use client'

import React from 'react'
import { Folder } from 'lucide-react'
import { formatDistanceToNow, isValid } from 'date-fns'
import { Card, CardContent } from '@/components/ui/card'
import { FolderContextMenu } from './file-context-menu'
import type { DocFolder } from '@/types/project-docs'

interface FolderCardProps {
  folder: DocFolder
  onOpen: (folder: DocFolder) => void
  onRename: (folder: DocFolder) => void
  onMove: (folder: DocFolder) => void
  onDelete: (folder: DocFolder) => void
}

export function FolderCard({
  folder,
  onOpen,
  onRename,
  onMove,
  onDelete,
}: FolderCardProps) {
  const modifiedDate = new Date(folder.updatedAt)
  const modifiedLabel = isValid(modifiedDate)
    ? formatDistanceToNow(modifiedDate, { addSuffix: true })
    : ''

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onOpen(folder)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(folder)
        }
      }}
      className="group cursor-pointer border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0 transition-all hover:border-blue-300 dark:hover:border-blue-700/70 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <CardContent className="p-3.5 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60">
            <Folder className="size-5 fill-blue-500/15" />
          </div>

          <FolderContextMenu
            folder={folder}
            onOpen={onOpen}
            onRename={onRename}
            onMove={onMove}
            onDelete={onDelete}
          />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
            {folder.name}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
            {folder.itemCount} {folder.itemCount === 1 ? 'item' : 'items'}
            {modifiedLabel ? ` · ${modifiedLabel}` : ''}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
