'use client'

import React, { useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { UploadCloud } from 'lucide-react'
import { useToast } from '@/provider/toster-provider'
import {
  buildBreadcrumbTrail,
  getFileCategory,
} from '@/lib/project-docs-mock'
import {
  useCreateFolder,
  useDeleteFolder,
  useDeleteProjectFile,
  useDownloadProjectFile,
  useFolderContents,
  useMoveFolder,
  useMoveProjectFile,
  useProjectFiles,
  useProjectFolders,
  useRenameFolder,
  useRenameProjectFile,
} from '@/hooks/useProjectDocs'
import { AttachmentsHeader } from './attachments-header'
import { AttachmentsToolbar } from './attachments-toolbar'
import { AttachmentsGrid } from './attachments-grid'
import { AttachmentsList } from './attachments-list'
import {
  AttachmentsEmptyState,
  AttachmentsLoadingSkeleton,
} from './attachments-empty-state'
import { CreateFolderDialog } from './create-folder-dialog'
import { FileUploadDialog } from './file-upload-dialog'
import { RenameDialog } from './rename-dialog'
import { MoveDialog } from './move-dialog'
import { FilePreviewDialog } from './file-preview-dialog'
import { FileDetailsDialog } from './file-details-dialog'
import { DeleteConfirmDialog } from './delete-confirm-dialog'
import type {
  DocFile,
  DocFileCategory,
  DocFolder,
  DocSortField,
  DocSortOrder,
  DocViewMode,
} from '@/types/project-docs'

interface AttachmentsProps {
  projectId?: string
}

type TargetItem =
  | { kind: 'folder'; item: DocFolder }
  | { kind: 'file'; item: DocFile }

const EMPTY_FOLDERS: DocFolder[] = []
const EMPTY_FILES: DocFile[] = []

export function Attachments({ projectId: propProjectId }: AttachmentsProps) {
  const params = useParams()
  const projectId = propProjectId || (params?.id as string) || 'default-project'
  const { showToast } = useToast()

  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<DocViewMode>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [fileTypeFilter, setFileTypeFilter] = useState<'all' | DocFileCategory>('all')
  const [sortField, setSortField] = useState<DocSortField>('updatedAt')
  const [sortOrder, setSortOrder] = useState<DocSortOrder>('desc')

  const [createFolderOpen, setCreateFolderOpen] = useState(false)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [droppedFiles, setDroppedFiles] = useState<File[]>([])
  const [isDraggingOver, setIsDraggingOver] = useState(false)

  const [renameTarget, setRenameTarget] = useState<TargetItem | null>(null)
  const [moveTarget, setMoveTarget] = useState<TargetItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<TargetItem | null>(null)
  const [previewFile, setPreviewFile] = useState<DocFile | null>(null)
  const [detailsFile, setDetailsFile] = useState<DocFile | null>(null)

  const foldersQuery = useProjectFolders(projectId)
  const filesQuery = useProjectFiles(projectId)
  const contentsQuery = useFolderContents(projectId, currentFolderId)

  const createFolder = useCreateFolder(projectId)
  const renameFolder = useRenameFolder(projectId)
  const moveFolder = useMoveFolder(projectId)
  const deleteFolder = useDeleteFolder(projectId)

  const renameFile = useRenameProjectFile(projectId)
  const moveFile = useMoveProjectFile(projectId)
  const deleteFile = useDeleteProjectFile(projectId)
  const downloadFile = useDownloadProjectFile()

  const allFolders = foldersQuery.data ?? EMPTY_FOLDERS
  const allFiles = filesQuery.data ?? EMPTY_FILES
  const breadcrumbs = contentsQuery.data?.breadcrumbs ?? [
    { id: null, name: 'Project Attachments' },
  ]
  const currentFolderName =
    contentsQuery.data?.folder?.name ?? 'Project Attachments'

  const hasSearch = searchQuery.trim().length > 0
  const hasFilters = hasSearch || fileTypeFilter !== 'all'

  const { visibleFolders, visibleFiles } = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const baseFolders = hasSearch
      ? allFolders
      : contentsQuery.data?.folders ?? []
    const baseFiles = hasSearch
      ? allFiles
      : contentsQuery.data?.files ?? []

    const filteredFolders =
      fileTypeFilter !== 'all'
        ? []
        : baseFolders.filter((folder) =>
            query ? folder.name.toLowerCase().includes(query) : true
          )

    const filteredFiles = baseFiles.filter((file) => {
      const matchesQuery = query
        ? file.name.toLowerCase().includes(query)
        : true
      const matchesType =
        fileTypeFilter === 'all'
          ? true
          : getFileCategory(file.mimeType, file.name) === fileTypeFilter
      return matchesQuery && matchesType
    })

    const direction = sortOrder === 'asc' ? 1 : -1

    const sortedFolders = [...filteredFolders].sort((a, b) => {
      if (sortField === 'name') {
        return a.name.localeCompare(b.name) * direction
      }
      if (sortField === 'size') {
        return (a.itemCount - b.itemCount) * direction
      }
      return (
        (new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()) *
        direction
      )
    })

    const sortedFiles = [...filteredFiles].sort((a, b) => {
      if (sortField === 'name') {
        return a.name.localeCompare(b.name) * direction
      }
      if (sortField === 'size') {
        return (a.size - b.size) * direction
      }
      return (
        (new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()) *
        direction
      )
    })

    return {
      visibleFolders: sortedFolders,
      visibleFiles: sortedFiles,
    }
  }, [
    allFiles,
    allFolders,
    contentsQuery.data,
    fileTypeFilter,
    hasSearch,
    searchQuery,
    sortField,
    sortOrder,
  ])

  const handleToggleSort = (field: DocSortField) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))
      return
    }
    setSortField(field)
    setSortOrder(field === 'name' ? 'asc' : 'desc')
  }

  const handleCopyFileLink = async (file: DocFile) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/dashboard/projects/${projectId}?attachment=${file.id}`
        : file.url

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl)
      }
      showToast({
        title: 'Link copied',
        subTitle: `Copied link for "${file.name}".`,
        variant: 'success',
        duration: 2000,
      })
    } catch {
      showToast({
        title: 'Could not copy link',
        subTitle: 'Clipboard permission is unavailable.',
        variant: 'error',
        duration: 2200,
      })
    }
  }

  const detailsLocationPath = useMemo(() => {
    if (!detailsFile) return 'Project Attachments'
    return buildBreadcrumbTrail(allFolders, detailsFile.folderId)
      .map((item) => item.name)
      .join(' / ')
  }, [allFolders, detailsFile])

  const handleExplorerDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDraggingOver(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setDroppedFiles(Array.from(e.dataTransfer.files))
      setUploadDialogOpen(true)
    }
  }

  const isLoading = contentsQuery.isLoading
  const isError = contentsQuery.isError
  const isEmpty =
    !isLoading &&
    !isError &&
    visibleFolders.length === 0 &&
    visibleFiles.length === 0

  return (
    <div
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes('Files')) {
          e.preventDefault()
          setIsDraggingOver(true)
        }
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsDraggingOver(false)
        }
      }}
      onDrop={handleExplorerDrop}
      className="relative space-y-5 p-4 sm:p-6 min-h-96"
    >
      {isDraggingOver && (
        <div className="pointer-events-none absolute inset-3 z-30 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary bg-blue-50/90 dark:bg-blue-950/80 backdrop-blur-xs">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm mb-3">
            <UploadCloud className="size-6" />
          </div>
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Drop files to upload to {currentFolderName}
          </p>
        </div>
      )}

      <AttachmentsHeader
        totalFolders={allFolders.length}
        totalFiles={allFiles.length}
        onNewFolder={() => setCreateFolderOpen(true)}
        onUploadFiles={() => setUploadDialogOpen(true)}
      />

      <AttachmentsToolbar
        breadcrumbs={breadcrumbs}
        onNavigate={(folderId) => {
          setCurrentFolderId(folderId)
          setSearchQuery('')
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        fileTypeFilter={fileTypeFilter}
        onFileTypeFilterChange={setFileTypeFilter}
        sortField={sortField}
        sortOrder={sortOrder}
        onSortChange={(field, order) => {
          setSortField(field)
          setSortOrder(order)
        }}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {isLoading ? (
        <AttachmentsLoadingSkeleton viewMode={viewMode} />
      ) : isError ? (
        <AttachmentsEmptyState
          variant="error"
          errorMessage={
            contentsQuery.error instanceof Error
              ? contentsQuery.error.message
              : undefined
          }
          onRetry={() => contentsQuery.refetch()}
        />
      ) : isEmpty ? (
        <AttachmentsEmptyState
          variant={hasFilters ? 'no-results' : 'empty-folder'}
          onNewFolder={() => setCreateFolderOpen(true)}
          onUploadFiles={() => setUploadDialogOpen(true)}
          onClearFilters={() => {
            setSearchQuery('')
            setFileTypeFilter('all')
          }}
        />
      ) : viewMode === 'grid' ? (
        <AttachmentsGrid
          folders={visibleFolders}
          files={visibleFiles}
          onOpenFolder={(folder) => {
            setCurrentFolderId(folder.id)
            setSearchQuery('')
          }}
          onRenameFolder={(folder) =>
            setRenameTarget({ kind: 'folder', item: folder })
          }
          onMoveFolder={(folder) =>
            setMoveTarget({ kind: 'folder', item: folder })
          }
          onDeleteFolder={(folder) =>
            setDeleteTarget({ kind: 'folder', item: folder })
          }
          onPreviewFile={setPreviewFile}
          onDownloadFile={(file) => downloadFile.mutate(file)}
          onCopyFileLink={handleCopyFileLink}
          onViewFileDetails={setDetailsFile}
          onRenameFile={(file) => setRenameTarget({ kind: 'file', item: file })}
          onMoveFile={(file) => setMoveTarget({ kind: 'file', item: file })}
          onDeleteFile={(file) => setDeleteTarget({ kind: 'file', item: file })}
        />
      ) : (
        <AttachmentsList
          folders={visibleFolders}
          files={visibleFiles}
          sortField={sortField}
          sortOrder={sortOrder}
          onToggleSort={handleToggleSort}
          onOpenFolder={(folder) => {
            setCurrentFolderId(folder.id)
            setSearchQuery('')
          }}
          onRenameFolder={(folder) =>
            setRenameTarget({ kind: 'folder', item: folder })
          }
          onMoveFolder={(folder) =>
            setMoveTarget({ kind: 'folder', item: folder })
          }
          onDeleteFolder={(folder) =>
            setDeleteTarget({ kind: 'folder', item: folder })
          }
          onPreviewFile={setPreviewFile}
          onDownloadFile={(file) => downloadFile.mutate(file)}
          onCopyFileLink={handleCopyFileLink}
          onViewFileDetails={setDetailsFile}
          onRenameFile={(file) => setRenameTarget({ kind: 'file', item: file })}
          onMoveFile={(file) => setMoveTarget({ kind: 'file', item: file })}
          onDeleteFile={(file) => setDeleteTarget({ kind: 'file', item: file })}
        />
      )}

      <CreateFolderDialog
        open={createFolderOpen}
        onOpenChange={setCreateFolderOpen}
        parentFolderName={currentFolderName}
        isSubmitting={createFolder.isPending}
        onSubmit={async (name) => {
          await createFolder.mutateAsync({ name, parentId: currentFolderId })
        }}
      />

      <FileUploadDialog
        open={uploadDialogOpen}
        onOpenChange={setUploadDialogOpen}
        projectId={projectId}
        currentFolderId={currentFolderId}
        currentFolderName={currentFolderName}
        initialFiles={droppedFiles}
        onClearInitialFiles={() => setDroppedFiles([])}
      />

      {renameTarget && (
        <RenameDialog
          key={renameTarget.item.id}
          open={Boolean(renameTarget)}
          onOpenChange={(open) => {
            if (!open) setRenameTarget(null)
          }}
          itemKind={renameTarget.kind}
          initialName={renameTarget.item.name}
          isSubmitting={renameFolder.isPending || renameFile.isPending}
          onSubmit={async (nextName) => {
            if (renameTarget.kind === 'folder') {
              await renameFolder.mutateAsync({
                folderId: renameTarget.item.id,
                name: nextName,
              })
            } else {
              await renameFile.mutateAsync({
                fileId: renameTarget.item.id,
                name: nextName,
              })
            }
          }}
        />
      )}

      {moveTarget && (
        <MoveDialog
          key={moveTarget.item.id}
          open={Boolean(moveTarget)}
          onOpenChange={(open) => {
            if (!open) setMoveTarget(null)
          }}
          itemKind={moveTarget.kind}
          itemId={moveTarget.item.id}
          itemName={moveTarget.item.name}
          currentParentId={
            moveTarget.kind === 'folder'
              ? moveTarget.item.parentId
              : moveTarget.item.folderId
          }
          folders={allFolders}
          isSubmitting={moveFolder.isPending || moveFile.isPending}
          onSubmit={async (targetFolderId) => {
            if (moveTarget.kind === 'folder') {
              await moveFolder.mutateAsync({
                folderId: moveTarget.item.id,
                targetFolderId,
              })
            } else {
              await moveFile.mutateAsync({
                fileId: moveTarget.item.id,
                targetFolderId,
              })
            }
          }}
        />
      )}

      {deleteTarget && (
        <DeleteConfirmDialog
          open={Boolean(deleteTarget)}
          onOpenChange={(open) => {
            if (!open) setDeleteTarget(null)
          }}
          itemKind={deleteTarget.kind}
          itemName={deleteTarget.item.name}
          isSubmitting={deleteFolder.isPending || deleteFile.isPending}
          onConfirm={async () => {
            if (deleteTarget.kind === 'folder') {
              await deleteFolder.mutateAsync(deleteTarget.item.id)
              if (currentFolderId === deleteTarget.item.id) {
                setCurrentFolderId(deleteTarget.item.parentId)
              }
            } else {
              await deleteFile.mutateAsync(deleteTarget.item.id)
            }
          }}
        />
      )}

      <FilePreviewDialog
        file={previewFile}
        open={Boolean(previewFile)}
        onOpenChange={(open) => {
          if (!open) setPreviewFile(null)
        }}
        onDownload={(file) => downloadFile.mutate(file)}
      />

      <FileDetailsDialog
        file={detailsFile}
        locationPath={detailsLocationPath}
        open={Boolean(detailsFile)}
        onOpenChange={(open) => {
          if (!open) setDetailsFile(null)
        }}
        onDownload={(file) => downloadFile.mutate(file)}
        onCopyLink={handleCopyFileLink}
      />
    </div>
  )
}

export default Attachments
