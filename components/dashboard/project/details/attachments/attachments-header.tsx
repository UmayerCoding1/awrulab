'use client'

import React from 'react'
import { FolderPlus, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AttachmentsHeaderProps {
  totalFolders: number
  totalFiles: number
  onNewFolder: () => void
  onUploadFiles: () => void
}

export function AttachmentsHeader({
  totalFolders,
  totalFiles,
  onNewFolder,
  onUploadFiles,
}: AttachmentsHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Project Attachments
          </h2>
          <span className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-neutral-600 dark:text-neutral-300">
            {totalFolders} {totalFolders === 1 ? 'folder' : 'folders'} ·{' '}
            {totalFiles} {totalFiles === 1 ? 'file' : 'files'}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          Organize project attachments, assets, and deliverables in one shared workspace.
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onNewFolder}
          className="cursor-pointer"
        >
          <FolderPlus className="size-3.5" />
          <span>New Folder</span>
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={onUploadFiles}
          className="cursor-pointer"
        >
          <Upload className="size-3.5" />
          <span>Upload Files</span>
        </Button>
      </div>
    </div>
  )
}
