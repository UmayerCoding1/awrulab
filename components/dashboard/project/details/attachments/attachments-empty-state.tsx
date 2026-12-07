'use client'

import React from 'react'
import {
  AlertTriangle,
  FolderOpen,
  FolderPlus,
  RefreshCw,
  SearchX,
  Upload,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface AttachmentsEmptyStateProps {
  variant: 'empty-folder' | 'no-results' | 'error'
  onNewFolder?: () => void
  onUploadFiles?: () => void
  onClearFilters?: () => void
  onRetry?: () => void
  errorMessage?: string
}

export function AttachmentsEmptyState({
  variant,
  onNewFolder,
  onUploadFiles,
  onClearFilters,
  onRetry,
  errorMessage,
}: AttachmentsEmptyStateProps) {
  if (variant === 'error') {
    return (
      <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
        <CardContent className="flex flex-col items-center justify-center text-center py-14 px-4">
          <div className="w-11 h-11 rounded-full bg-rose-50 dark:bg-rose-950/50 flex items-center justify-center mb-3 ring-1 ring-rose-200/70 dark:ring-rose-800/60">
            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          </div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Unable to load attachments
          </h3>
          <p className="mt-1 text-xs text-muted-foreground max-w-72">
            {errorMessage || 'An unexpected error occurred while loading this folder.'}
          </p>
          {onRetry && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="mt-4 cursor-pointer"
            >
              <RefreshCw className="size-3.5" />
              <span>Retry</span>
            </Button>
          )}
        </CardContent>
      </Card>
    )
  }

  if (variant === 'no-results') {
    return (
      <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
        <CardContent className="flex flex-col items-center justify-center text-center py-14 px-4">
          <div className="w-11 h-11 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3">
            <SearchX className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
          </div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            No matching files or folders
          </h3>
          <p className="mt-1 text-xs text-muted-foreground max-w-72">
            Try adjusting your search query or clearing the file type filter.
          </p>
          {onClearFilters && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              className="mt-4 cursor-pointer"
            >
              Clear filters
            </Button>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
      <CardContent className="flex flex-col items-center justify-center text-center py-14 px-4">
        <div className="w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-3 ring-1 ring-blue-200/70 dark:ring-blue-800/60">
          <FolderOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          This folder is empty
        </h3>
        <p className="mt-1 text-xs text-muted-foreground max-w-72">
          Drag and drop files anywhere here, upload attachments, or create a subfolder to organize assets.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {onNewFolder && (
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
          )}
          {onUploadFiles && (
            <Button
              type="button"
              size="sm"
              onClick={onUploadFiles}
              className="cursor-pointer"
            >
              <Upload className="size-3.5" />
              <span>Upload Files</span>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function AttachmentsLoadingSkeleton({ viewMode }: { viewMode: 'grid' | 'list' }) {
  if (viewMode === 'list') {
    return (
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden">
        <div className="divide-y divide-border/60">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between px-4 py-3 gap-4 animate-pulse">
              <div className="flex items-center gap-3 flex-1">
                <div className="h-8 w-8 rounded-lg bg-neutral-200/70 dark:bg-neutral-800" />
                <div className="h-3.5 w-44 rounded bg-neutral-200/70 dark:bg-neutral-800" />
              </div>
              <div className="h-3 w-16 rounded bg-neutral-100 dark:bg-neutral-800 hidden sm:block" />
              <div className="h-3 w-14 rounded bg-neutral-100 dark:bg-neutral-800 hidden md:block" />
              <div className="h-3 w-20 rounded bg-neutral-100 dark:bg-neutral-800 hidden lg:block" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 space-y-3 animate-pulse"
        >
          <div className="h-24 rounded-lg bg-neutral-100 dark:bg-neutral-800" />
          <div className="h-3.5 w-3/4 rounded bg-neutral-200/70 dark:bg-neutral-800" />
          <div className="h-3 w-1/2 rounded bg-neutral-100 dark:bg-neutral-800" />
        </div>
      ))}
    </div>
  )
}
