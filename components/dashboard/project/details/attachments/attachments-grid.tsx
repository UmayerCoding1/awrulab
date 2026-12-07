'use client'

import React from 'react'
import { FolderCard } from './folder-card'
import { FileCard } from './file-card'
import type { DocFile, DocFolder } from '@/types/project-docs'

interface AttachmentsGridProps {
  folders: DocFolder[]
  files: DocFile[]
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

export function AttachmentsGrid({
  folders,
  files,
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
}: AttachmentsGridProps) {
  return (
    <div className="space-y-6">
      {folders.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Folders
            </h3>
            <span className="text-xs text-muted-foreground tabular-nums">
              ({folders.length})
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {folders.map((folder) => (
              <FolderCard
                key={folder.id}
                folder={folder}
                onOpen={onOpenFolder}
                onRename={onRenameFolder}
                onMove={onMoveFolder}
                onDelete={onDeleteFolder}
              />
            ))}
          </div>
        </section>
      )}

      {files.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Files
            </h3>
            <span className="text-xs text-muted-foreground tabular-nums">
              ({files.length})
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {files.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onPreview={onPreviewFile}
                onDownload={onDownloadFile}
                onCopyLink={onCopyFileLink}
                onDetails={onViewFileDetails}
                onRename={onRenameFile}
                onMove={onMoveFile}
                onDelete={onDeleteFile}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
