'use client'

import React from 'react'
import { Download, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  formatFileSize,
  getFileTypeLabel,
  isPreviewableImage,
  isPreviewablePdf,
} from '@/lib/project-docs-mock'
import { AttachmentFileIcon } from './attachment-file-icon'
import type { DocFile } from '@/types/project-docs'

interface FilePreviewDialogProps {
  file: DocFile | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onDownload: (file: DocFile) => void
}

export function FilePreviewDialog({
  file,
  open,
  onOpenChange,
  onDownload,
}: FilePreviewDialogProps) {
  if (!file) return null

  const isImage = isPreviewableImage(file.mimeType, file.name)
  const isPdf = isPreviewablePdf(file.mimeType, file.name)
  const typeLabel = getFileTypeLabel(file.mimeType, file.name)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="truncate pr-8 text-base">
            {file.name}
          </DialogTitle>
          <DialogDescription className="text-xs tabular-nums">
            {typeLabel} · {formatFileSize(file.size)} · Uploaded by {file.uploadedBy}
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-border bg-neutral-50 dark:bg-neutral-950 overflow-hidden flex items-center justify-center min-h-72 max-h-[65vh]">
          {isImage ? (
            <img
              src={file.url}
              alt={file.name}
              className="max-h-[60vh] w-auto object-contain"
            />
          ) : isPdf ? (
            <iframe
              src={file.url}
              title={file.name}
              className="h-[60vh] w-full border-0 bg-white"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-8 space-y-3">
              <AttachmentFileIcon
                mimeType={file.mimeType}
                fileName={file.name}
                size="lg"
              />
              <div>
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  Preview unavailable for {typeLabel} files
                </p>
                <p className="mt-1 text-xs text-muted-foreground max-w-sm">
                  Download this attachment to open it in its native application.
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => onDownload(file)}
                className="cursor-pointer"
              >
                <Download className="size-3.5" />
                <span>Download File</span>
              </Button>
            </div>
          )}
        </div>

        <DialogFooter>
          {(isImage || isPdf) && !file.url.startsWith('#') && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.open(file.url, '_blank', 'noopener,noreferrer')}
              className="cursor-pointer"
            >
              <ExternalLink className="size-3.5" />
              <span>Open in New Tab</span>
            </Button>
          )}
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
