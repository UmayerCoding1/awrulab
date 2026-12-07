'use client'

import React from 'react'
import { CheckCircle2, RefreshCw, X, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatFileSize, getFileTypeLabel } from '@/lib/project-docs-mock'
import { AttachmentFileIcon } from './attachment-file-icon'
import type { UploadQueueItem } from '@/types/project-docs'
import { cn } from '@/lib/utils'

interface UploadProgressProps {
  items: UploadQueueItem[]
  onCancel: (id: string) => void
  onRetry: (id: string) => void
  onRemove: (id: string) => void
}

export function UploadProgress({
  items,
  onCancel,
  onRetry,
  onRemove,
}: UploadProgressProps) {
  if (items.length === 0) return null

  return (
    <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
      {items.map((item) => {
        const typeLabel = getFileTypeLabel(item.mimeType, item.name)
        const isUploading = item.status === 'uploading'
        const isError = item.status === 'error' || item.status === 'cancelled'
        const isSuccess = item.status === 'success'

        return (
          <div
            key={item.id}
            className="rounded-lg border border-border bg-neutral-50/70 dark:bg-neutral-900/60 p-2.5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <AttachmentFileIcon
                  mimeType={item.mimeType}
                  fileName={item.name}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-neutral-900 dark:text-neutral-100">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    {typeLabel} · {formatFileSize(item.size)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {isSuccess && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="size-3.5" />
                    <span>Uploaded</span>
                  </span>
                )}

                {isUploading && (
                  <>
                    <span className="text-[11px] font-medium tabular-nums text-blue-600 dark:text-blue-400 mr-1">
                      {item.progress}%
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Cancel upload for ${item.name}`}
                      onClick={() => onCancel(item.id)}
                      className="text-muted-foreground hover:text-destructive cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </Button>
                  </>
                )}

                {isError && (
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Retry upload for ${item.name}`}
                      onClick={() => onRetry(item.id)}
                      className="text-muted-foreground hover:text-primary cursor-pointer"
                    >
                      <RefreshCw className="size-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemove(item.id)}
                      className="text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </Button>
                  </>
                )}

                {item.status === 'queued' && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => onRemove(item.id)}
                    className="text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <X className="size-3.5" />
                  </Button>
                )}
              </div>
            </div>

            {(isUploading || isSuccess) && (
              <div className="h-1.5 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                <div
                  style={{ width: `${item.progress}%` }}
                  className={cn(
                    'h-full rounded-full transition-all duration-200',
                    isSuccess ? 'bg-emerald-500' : 'bg-primary'
                  )}
                />
              </div>
            )}

            {isError && (
              <div className="flex items-center gap-1.5 text-[11px] text-rose-600 dark:text-rose-400">
                <XCircle className="size-3 shrink-0" />
                <span>
                  {item.errorMessage ||
                    (item.status === 'cancelled' ? 'Upload cancelled' : 'Upload failed')}
                </span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
