'use client'

import React from 'react'
import { format, isValid } from 'date-fns'
import { Copy, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { formatFileSize, getFileTypeLabel } from '@/lib/project-docs-mock'
import { AttachmentFileIcon } from './attachment-file-icon'
import type { DocFile } from '@/types/project-docs'

interface FileDetailsDialogProps {
  file: DocFile | null
  locationPath: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onDownload: (file: DocFile) => void
  onCopyLink: (file: DocFile) => void
}

function formatDateTime(value: string): string {
  const date = new Date(value)
  return isValid(date) ? format(date, "MMM d, yyyy 'at' h:mm a") : '—'
}

export function FileDetailsDialog({
  file,
  locationPath,
  open,
  onOpenChange,
  onDownload,
  onCopyLink,
}: FileDetailsDialogProps) {
  if (!file) return null

  const rows = [
    { label: 'Type', value: getFileTypeLabel(file.mimeType, file.name) },
    { label: 'MIME type', value: file.mimeType },
    { label: 'Size', value: formatFileSize(file.size) },
    { label: 'Location', value: locationPath },
    { label: 'Uploaded by', value: file.uploadedBy },
    { label: 'Created', value: formatDateTime(file.createdAt) },
    { label: 'Modified', value: formatDateTime(file.updatedAt) },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 pr-6">
            <AttachmentFileIcon mimeType={file.mimeType} fileName={file.name} size="md" />
            <div className="min-w-0">
              <DialogTitle className="truncate text-base">{file.name}</DialogTitle>
              <DialogDescription className="text-xs">
                Attachment metadata and properties
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <dl className="divide-y divide-border/60 rounded-lg border border-border text-xs">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 px-3 py-2.5"
            >
              <dt className="text-muted-foreground shrink-0">{row.label}</dt>
              <dd className="text-right font-medium text-neutral-900 dark:text-neutral-100 truncate">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onCopyLink(file)}
            className="cursor-pointer"
          >
            <Copy className="size-3.5" />
            <span>Copy Link</span>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => onDownload(file)}
            className="cursor-pointer"
          >
            <Download className="size-3.5" />
            <span>Download</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
