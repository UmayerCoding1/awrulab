'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import {
  formatFileSize,
  getFileTypeLabel,
  isPreviewableImage,
} from '@/lib/project-docs-mock'
import { AttachmentFileIcon } from './attachment-file-icon'
import { FileContextMenu } from './file-context-menu'
import type { DocFile } from '@/types/project-docs'

interface FileCardProps {
  file: DocFile
  onPreview: (file: DocFile) => void
  onDownload: (file: DocFile) => void
  onCopyLink: (file: DocFile) => void
  onDetails: (file: DocFile) => void
  onRename: (file: DocFile) => void
  onMove: (file: DocFile) => void
  onDelete: (file: DocFile) => void
}

export function FileCard({
  file,
  onPreview,
  onDownload,
  onCopyLink,
  onDetails,
  onRename,
  onMove,
  onDelete,
}: FileCardProps) {
  const showThumbnail =
    isPreviewableImage(file.mimeType, file.name) &&
    Boolean(file.thumbnailUrl || file.url)
  const typeLabel = getFileTypeLabel(file.mimeType, file.name)

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onPreview(file)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onPreview(file)
        }
      }}
      className="group cursor-pointer overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0 transition-all hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <div className="relative h-32 w-full bg-neutral-50 dark:bg-neutral-800/60 border-b border-border/50 flex items-center justify-center overflow-hidden">
        {showThumbnail ? (
          <img
            src={file.thumbnailUrl || file.url}
            alt={file.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <AttachmentFileIcon mimeType={file.mimeType} fileName={file.name} size="lg" />
        )}

        <div className="absolute top-2 right-2 rounded-md bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xs shadow-xs">
          <FileContextMenu
            file={file}
            onPreview={onPreview}
            onDownload={onDownload}
            onCopyLink={onCopyLink}
            onDetails={onDetails}
            onRename={onRename}
            onMove={onMove}
            onDelete={onDelete}
          />
        </div>
      </div>

      <CardContent className="p-3.5 gap-1.5">
        <p
          className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100"
          title={file.name}
        >
          {file.name}
        </p>
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="truncate">{typeLabel}</span>
          <span className="shrink-0 tabular-nums">{formatFileSize(file.size)}</span>
        </div>
      </CardContent>
    </Card>
  )
}
