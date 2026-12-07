'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Folder, Loader2, UploadCloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useToast } from '@/provider/toster-provider'
import {
  formatFileSize,
  MAX_UPLOAD_FILE_SIZE_BYTES,
  validateUploadFile,
} from '@/lib/project-docs-mock'
import { useUploadProjectFiles } from '@/hooks/useProjectDocs'
import { UploadProgress } from './upload-progress'
import type { UploadQueueItem } from '@/types/project-docs'
import { cn } from '@/lib/utils'

interface FileUploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  projectId: string
  currentFolderId: string | null
  currentFolderName: string
  initialFiles?: File[]
  onClearInitialFiles?: () => void
}

function buildQueueItems(files: File[]): UploadQueueItem[] {
  return files.map((file, index) => {
    const validationError = validateUploadFile(file)
    return {
      id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
      file,
      name: file.name,
      size: file.size,
      mimeType: file.type || 'application/octet-stream',
      progress: 0,
      status: validationError ? 'error' : 'queued',
      errorMessage: validationError ?? undefined,
    }
  })
}

export function FileUploadDialog({
  open,
  onOpenChange,
  projectId,
  currentFolderId,
  currentFolderName,
  initialFiles,
  onClearInitialFiles,
}: FileUploadDialogProps) {
  const [queue, setQueue] = useState<UploadQueueItem[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const controllersRef = useRef<Map<string, AbortController>>(new Map())
  const { showToast } = useToast()
  const uploadMutation = useUploadProjectFiles(projectId)

  useEffect(() => {
    if (open && initialFiles && initialFiles.length > 0) {
      setQueue((prev) => [...prev, ...buildQueueItems(initialFiles)])
      onClearInitialFiles?.()
    }
  }, [open, initialFiles, onClearInitialFiles])

  const addFiles = (fileList: FileList | File[] | null) => {
    if (!fileList) return
    const files = Array.from(fileList)
    if (files.length === 0) return
    const nextItems = buildQueueItems(files)
    setQueue((prev) => [...prev, ...nextItems])
  }

  const uploadSingleItem = async (item: UploadQueueItem): Promise<boolean> => {
    const validationError = validateUploadFile(item.file)
    if (validationError) {
      setQueue((prev) =>
        prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, status: 'error', errorMessage: validationError }
            : entry
        )
      )
      return false
    }

    const controller = new AbortController()
    controllersRef.current.set(item.id, controller)

    setQueue((prev) =>
      prev.map((entry) =>
        entry.id === item.id
          ? { ...entry, status: 'uploading', progress: 5, errorMessage: undefined }
          : entry
      )
    )

    try {
      await uploadMutation.mutateAsync({
        file: item.file,
        folderId: currentFolderId,
        signal: controller.signal,
        onProgress: (percent) => {
          setQueue((prev) =>
            prev.map((entry) =>
              entry.id === item.id ? { ...entry, progress: percent } : entry
            )
          )
        },
      })
      setQueue((prev) =>
        prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, status: 'success', progress: 100 }
            : entry
        )
      )
      return true
    } catch (error) {
      const aborted =
        error instanceof DOMException && error.name === 'AbortError'
      setQueue((prev) =>
        prev.map((entry) =>
          entry.id === item.id
            ? {
                ...entry,
                status: aborted ? 'cancelled' : 'error',
                errorMessage: aborted
                  ? 'Upload cancelled'
                  : error instanceof Error
                    ? error.message
                    : 'Upload failed',
              }
            : entry
        )
      )
      return false
    } finally {
      controllersRef.current.delete(item.id)
    }
  }

  const handleStartUpload = async () => {
    const pending = queue.filter((item) => item.status === 'queued')
    if (pending.length === 0) return

    const results = await Promise.all(pending.map((item) => uploadSingleItem(item)))
    const successCount = results.filter(Boolean).length
    const failedCount = results.length - successCount

    if (successCount > 0 && failedCount === 0) {
      showToast({
        title: 'Upload complete',
        subTitle: `${successCount} ${successCount === 1 ? 'file' : 'files'} uploaded to ${currentFolderName}.`,
        variant: 'success',
        duration: 2400,
      })
    } else if (successCount > 0 && failedCount > 0) {
      showToast({
        title: 'Partial upload complete',
        subTitle: `${successCount} uploaded, ${failedCount} failed or cancelled.`,
        variant: 'warning',
        duration: 2800,
      })
    } else if (failedCount > 0) {
      showToast({
        title: 'Upload failed',
        subTitle: 'No files were uploaded. You can retry failed items.',
        variant: 'error',
        duration: 2600,
      })
    }
  }

  const handleCancelItem = (id: string) => {
    const controller = controllersRef.current.get(id)
    controller?.abort()
  }

  const handleRetryItem = async (id: string) => {
    const target = queue.find((item) => item.id === id)
    if (!target) return
    const ok = await uploadSingleItem(target)
    if (ok) {
      showToast({
        title: 'File uploaded',
        subTitle: target.name,
        variant: 'success',
        duration: 2000,
      })
    }
  }

  const handleRemoveItem = (id: string) => {
    controllersRef.current.get(id)?.abort()
    setQueue((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      controllersRef.current.forEach((controller) => controller.abort())
      controllersRef.current.clear()
      setQueue([])
      setIsDragOver(false)
    }
    onOpenChange(nextOpen)
  }

  const isUploadingAny = queue.some((item) => item.status === 'uploading')
  const queuedCount = queue.filter((item) => item.status === 'queued').length

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <UploadCloud className="size-4 text-primary" />
            <span>Upload Files</span>
          </DialogTitle>
          <DialogDescription className="flex items-center gap-1.5 text-xs">
            <span>Destination:</span>
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <Folder className="size-3.5 text-blue-600 dark:text-blue-400" />
              {currentFolderName}
            </span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              addFiles(e.target.files)
              e.target.value = ''
            }}
          />

          <div
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                inputRef.current?.click()
              }
            }}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragOver(true)
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setIsDragOver(false)
              addFiles(e.dataTransfer.files)
            }}
            className={cn(
              'flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors cursor-pointer',
              isDragOver
                ? 'border-primary bg-blue-50/70 dark:bg-blue-950/30'
                : 'border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600 bg-neutral-50/60 dark:bg-neutral-900/40'
            )}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 mb-2.5">
              <UploadCloud className="size-5" />
            </div>
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Drop files here or click to browse
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Images, PDF, DOCX, XLSX, ZIP, and videos up to{' '}
              {formatFileSize(MAX_UPLOAD_FILE_SIZE_BYTES)}
            </p>
          </div>

          <UploadProgress
            items={queue}
            onCancel={handleCancelItem}
            onRetry={handleRetryItem}
            onRemove={handleRemoveItem}
          />
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => handleClose(false)}
            className="cursor-pointer"
          >
            {queue.length > 0 && queuedCount === 0 && !isUploadingAny
              ? 'Done'
              : 'Cancel'}
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={queuedCount === 0 || isUploadingAny}
            onClick={handleStartUpload}
            className="cursor-pointer"
          >
            {isUploadingAny && <Loader2 className="size-3.5 animate-spin" />}
            <span>
              {isUploadingAny
                ? 'Uploading...'
                : queuedCount > 0
                  ? `Upload ${queuedCount} ${queuedCount === 1 ? 'File' : 'Files'}`
                  : 'Upload Files'}
            </span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
