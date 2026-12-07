'use client'

import React from 'react'
import { format, isValid } from 'date-fns'
import { ArrowDown, ArrowUp, Folder } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  formatFileSize,
  getFileTypeLabel,
  isPreviewableImage,
} from '@/lib/project-docs-mock'
import { AttachmentFileIcon } from './attachment-file-icon'
import { FileContextMenu, FolderContextMenu } from './file-context-menu'
import type {
  DocFile,
  DocFolder,
  DocSortField,
  DocSortOrder,
} from '@/types/project-docs'

interface AttachmentsListProps {
  folders: DocFolder[]
  files: DocFile[]
  sortField: DocSortField
  sortOrder: DocSortOrder
  onToggleSort: (field: DocSortField) => void
  onOpenFolder: (folder: DocFolder) => void
  onRenameFolder: (folder: DocFolder) => void
  onMoveFolder: (folder: DocFolder) => void
  onDeleteFolder: (folder: DocFolder) => void
  onPreviewFile: (file: DocFile) => void
  onDownloadFile: (file: DocFile) => void
  onCopyFileLink: (file: DocFile) => void
  onViewFileDetails: (file: DocFile) => void
  onRenameFile: (file: DocFile) => void
  onMoveFile: (file: DocFile) => void
  onDeleteFile: (file: DocFile) => void
}

function SortIndicator({
  field,
  activeField,
  order,
}: {
  field: DocSortField
  activeField: DocSortField
  order: DocSortOrder
}) {
  if (field !== activeField) return null
  return order === 'asc' ? (
    <ArrowUp className="size-3 inline-block ml-1" />
  ) : (
    <ArrowDown className="size-3 inline-block ml-1" />
  )
}

function formatModifiedDate(value: string): string {
  const date = new Date(value)
  return isValid(date) ? format(date, 'MMM d, yyyy') : '—'
}

export function AttachmentsList({
  folders,
  files,
  sortField,
  sortOrder,
  onToggleSort,
  onOpenFolder,
  onRenameFolder,
  onMoveFolder,
  onDeleteFolder,
  onPreviewFile,
  onDownloadFile,
  onCopyFileLink,
  onViewFileDetails,
  onRenameFile,
  onMoveFile,
  onDeleteFile,
}: AttachmentsListProps) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-neutral-50/80 dark:bg-neutral-900/60 hover:bg-neutral-50/80">
            <TableHead className="px-4 text-xs font-semibold text-muted-foreground">
              <button
                type="button"
                onClick={() => onToggleSort('name')}
                className="inline-flex items-center hover:text-foreground cursor-pointer"
              >
                Name
                <SortIndicator field="name" activeField={sortField} order={sortOrder} />
              </button>
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground hidden sm:table-cell">
              Type
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground hidden md:table-cell">
              <button
                type="button"
                onClick={() => onToggleSort('size')}
                className="inline-flex items-center hover:text-foreground cursor-pointer"
              >
                Size
                <SortIndicator field="size" activeField={sortField} order={sortOrder} />
              </button>
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground hidden lg:table-cell">
              <button
                type="button"
                onClick={() => onToggleSort('updatedAt')}
                className="inline-flex items-center hover:text-foreground cursor-pointer"
              >
                Modified date
                <SortIndicator field="updatedAt" activeField={sortField} order={sortOrder} />
              </button>
            </TableHead>
            <TableHead className="w-16 text-right px-4 text-xs font-semibold text-muted-foreground">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {folders.map((folder) => (
            <TableRow
              key={folder.id}
              onClick={() => onOpenFolder(folder)}
              className="cursor-pointer"
            >
              <TableCell className="px-4 py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60">
                    <Folder className="size-4 fill-blue-500/15" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {folder.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground sm:hidden">
                      Folder · {folder.itemCount} {folder.itemCount === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-xs text-muted-foreground hidden sm:table-cell">
                Folder
              </TableCell>
              <TableCell className="text-xs text-muted-foreground tabular-nums hidden md:table-cell">
                {folder.itemCount} {folder.itemCount === 1 ? 'item' : 'items'}
              </TableCell>
              <TableCell className="text-xs text-muted-foreground tabular-nums hidden lg:table-cell">
                {formatModifiedDate(folder.updatedAt)}
              </TableCell>
              <TableCell className="text-right px-4">
                <FolderContextMenu
                  folder={folder}
                  onOpen={onOpenFolder}
                  onRename={onRenameFolder}
                  onMove={onMoveFolder}
                  onDelete={onDeleteFolder}
                />
              </TableCell>
            </TableRow>
          ))}

          {files.map((file) => {
            const showThumbnail =
              isPreviewableImage(file.mimeType, file.name) &&
              Boolean(file.thumbnailUrl || file.url)
            const typeLabel = getFileTypeLabel(file.mimeType, file.name)

            return (
              <TableRow
                key={file.id}
                onClick={() => onPreviewFile(file)}
                className="cursor-pointer"
              >
                <TableCell className="px-4 py-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    {showThumbnail ? (
                      <img
                        src={file.thumbnailUrl || file.url}
                        alt={file.name}
                        className="h-8 w-8 shrink-0 rounded-lg object-cover border border-border/60"
                      />
                    ) : (
                      <AttachmentFileIcon
                        mimeType={file.mimeType}
                        fileName={file.name}
                        size="sm"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100 max-w-60 sm:max-w-xs md:max-w-sm">
                        {file.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground sm:hidden tabular-nums">
                        {typeLabel} · {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground hidden sm:table-cell">
                  {typeLabel}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground tabular-nums hidden md:table-cell">
                  {formatFileSize(file.size)}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground tabular-nums hidden lg:table-cell">
                  {formatModifiedDate(file.updatedAt)}
                </TableCell>
                <TableCell className="text-right px-4">
                  <FileContextMenu
                    file={file}
                    onPreview={onPreviewFile}
                    onDownload={onDownloadFile}
                    onCopyLink={onCopyFileLink}
                    onDetails={onViewFileDetails}
                    onRename={onRenameFile}
                    onMove={onMoveFile}
                    onDelete={onDeleteFile}
                  />
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
