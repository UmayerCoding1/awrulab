export type DocFileCategory =
  | 'image'
  | 'pdf'
  | 'document'
  | 'spreadsheet'
  | 'archive'
  | 'video'
  | 'other'

export type DocViewMode = 'grid' | 'list'

export type DocSortField = 'name' | 'size' | 'updatedAt'

export type DocSortOrder = 'asc' | 'desc'

export interface DocFolder {
  id: string
  projectId: string
  parentId: string | null
  name: string
  itemCount: number
  createdAt: string
  updatedAt: string
}

export interface DocFile {
  id: string
  projectId: string
  folderId: string | null
  name: string
  mimeType: string
  size: number
  url: string
  thumbnailUrl?: string | null
  uploadedBy: string
  createdAt: string
  updatedAt: string
}

export interface DocBreadcrumbItem {
  id: string | null
  name: string
}

export interface FolderContentsResult {
  folder: DocFolder | null
  breadcrumbs: DocBreadcrumbItem[]
  folders: DocFolder[]
  files: DocFile[]
}

export type UploadItemStatus =
  | 'queued'
  | 'uploading'
  | 'success'
  | 'error'
  | 'cancelled'

export interface UploadQueueItem {
  id: string
  file: File
  name: string
  size: number
  mimeType: string
  progress: number
  status: UploadItemStatus
  errorMessage?: string
}
