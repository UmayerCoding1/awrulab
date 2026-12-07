import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@/provider/toster-provider'
import {
  buildBreadcrumbTrail,
  createInitialMockDocs,
  getDescendantFolderIds,
} from '@/lib/project-docs-mock'
import type {
  DocFile,
  DocFolder,
  FolderContentsResult,
} from '@/types/project-docs'

interface ProjectDocsBucket {
  folders: DocFolder[]
  files: DocFile[]
}

const mockStore = new Map<string, ProjectDocsBucket>()

function getProjectBucket(projectId: string): ProjectDocsBucket {
  const key = projectId || 'default-project'
  const existing = mockStore.get(key)
  if (existing) return existing
  const initial = createInitialMockDocs(key)
  mockStore.set(key, initial)
  return initial
}

function recalculateFolderCounts(bucket: ProjectDocsBucket): DocFolder[] {
  return bucket.folders.map((folder) => {
    const childFolders = bucket.folders.filter(
      (item) => item.parentId === folder.id
    ).length
    const childFiles = bucket.files.filter(
      (item) => item.folderId === folder.id
    ).length
    return {
      ...folder,
      itemCount: childFolders + childFiles,
    }
  })
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const projectDocsKeys = {
  all: ['project-docs'] as const,
  project: (projectId: string) => ['project-docs', projectId] as const,
  folders: (projectId: string) =>
    ['project-docs', projectId, 'folders'] as const,
  files: (projectId: string) => ['project-docs', projectId, 'files'] as const,
  folderContents: (projectId: string, folderId: string | null) =>
    ['project-docs', projectId, 'contents', folderId ?? 'root'] as const,
}

export function useProjectFolders(projectId: string) {
  return useQuery({
    queryKey: projectDocsKeys.folders(projectId),
    queryFn: async (): Promise<DocFolder[]> => {
      await delay(160)
      const bucket = getProjectBucket(projectId)
      bucket.folders = recalculateFolderCounts(bucket)
      return [...bucket.folders]
    },
    enabled: Boolean(projectId),
  })
}

export function useProjectFiles(projectId: string) {
  return useQuery({
    queryKey: projectDocsKeys.files(projectId),
    queryFn: async (): Promise<DocFile[]> => {
      await delay(160)
      const bucket = getProjectBucket(projectId)
      return [...bucket.files]
    },
    enabled: Boolean(projectId),
  })
}

export function useFolderContents(projectId: string, folderId: string | null) {
  return useQuery({
    queryKey: projectDocsKeys.folderContents(projectId, folderId),
    queryFn: async (): Promise<FolderContentsResult> => {
      await delay(180)
      const bucket = getProjectBucket(projectId)
      bucket.folders = recalculateFolderCounts(bucket)
      const currentFolder = folderId
        ? bucket.folders.find((item) => item.id === folderId) ?? null
        : null
      const breadcrumbs = buildBreadcrumbTrail(bucket.folders, folderId)
      const folders = bucket.folders.filter(
        (item) => item.parentId === folderId
      )
      const files = bucket.files.filter((item) => item.folderId === folderId)

      return {
        folder: currentFolder,
        breadcrumbs,
        folders,
        files,
      }
    },
    enabled: Boolean(projectId),
  })
}

export function useCreateFolder(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (input: {
      name: string
      parentId: string | null
    }): Promise<DocFolder> => {
      await delay(200)
      const trimmed = input.name.trim()
      if (!trimmed) {
        throw new Error('Folder name is required')
      }
      const bucket = getProjectBucket(projectId)
      const duplicate = bucket.folders.some(
        (item) =>
          item.parentId === input.parentId &&
          item.name.toLowerCase() === trimmed.toLowerCase()
      )
      if (duplicate) {
        throw new Error('A folder with that name already exists here')
      }

      const now = new Date().toISOString()
      const created: DocFolder = {
        id: `${projectId}-fld-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        projectId,
        parentId: input.parentId,
        name: trimmed,
        itemCount: 0,
        createdAt: now,
        updatedAt: now,
      }
      bucket.folders = recalculateFolderCounts({
        ...bucket,
        folders: [created, ...bucket.folders],
      })
      return created
    },
    onSuccess: (folder) => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      showToast({
        title: 'Folder created',
        subTitle: `"${folder.name}" is ready.`,
        variant: 'success',
        duration: 2200,
      })
    },
    onError: (error: Error) => {
      showToast({
        title: 'Could not create folder',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
  })
}

export function useRenameFolder(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (input: {
      folderId: string
      name: string
    }): Promise<DocFolder> => {
      await delay(160)
      const trimmed = input.name.trim()
      if (!trimmed) {
        throw new Error('Folder name is required')
      }
      const bucket = getProjectBucket(projectId)
      const target = bucket.folders.find((item) => item.id === input.folderId)
      if (!target) {
        throw new Error('Folder not found')
      }
      const updated: DocFolder = {
        ...target,
        name: trimmed,
        updatedAt: new Date().toISOString(),
      }
      bucket.folders = bucket.folders.map((item) =>
        item.id === input.folderId ? updated : item
      )
      return updated
    },
    onSuccess: (folder) => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      showToast({
        title: 'Folder renamed',
        subTitle: `Renamed to "${folder.name}".`,
        variant: 'success',
        duration: 2000,
      })
    },
    onError: (error: Error) => {
      showToast({
        title: 'Could not rename folder',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
  })
}

export function useMoveFolder(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (input: {
      folderId: string
      targetFolderId: string | null
    }): Promise<DocFolder> => {
      await delay(180)
      const bucket = getProjectBucket(projectId)
      const target = bucket.folders.find((item) => item.id === input.folderId)
      if (!target) {
        throw new Error('Folder not found')
      }
      const blockedIds = getDescendantFolderIds(bucket.folders, input.folderId)
      if (input.targetFolderId && blockedIds.has(input.targetFolderId)) {
        throw new Error('Cannot move a folder into itself or a subfolder')
      }
      const updated: DocFolder = {
        ...target,
        parentId: input.targetFolderId,
        updatedAt: new Date().toISOString(),
      }
      bucket.folders = recalculateFolderCounts({
        ...bucket,
        folders: bucket.folders.map((item) =>
          item.id === input.folderId ? updated : item
        ),
      })
      return updated
    },
    onSuccess: (folder) => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      showToast({
        title: 'Folder moved',
        subTitle: `"${folder.name}" moved successfully.`,
        variant: 'success',
        duration: 2000,
      })
    },
    onError: (error: Error) => {
      showToast({
        title: 'Could not move folder',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
  })
}

export function useDeleteFolder(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (folderId: string): Promise<void> => {
      await delay(200)
      const bucket = getProjectBucket(projectId)
      const removeIds = getDescendantFolderIds(bucket.folders, folderId)
      bucket.folders = bucket.folders.filter((item) => !removeIds.has(item.id))
      bucket.files = bucket.files.filter(
        (item) => !item.folderId || !removeIds.has(item.folderId)
      )
      bucket.folders = recalculateFolderCounts(bucket)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      showToast({
        title: 'Folder deleted',
        subTitle: 'Folder and its contents were removed.',
        variant: 'success',
        duration: 2200,
      })
    },
    onError: (error: Error) => {
      showToast({
        title: 'Could not delete folder',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
  })
}

export function useUploadProjectFiles(projectId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: {
      file: File
      folderId: string | null
      onProgress?: (percent: number) => void
      signal?: AbortSignal
    }): Promise<DocFile> => {
      const steps = [15, 38, 64, 88, 100]
      for (const percent of steps) {
        if (input.signal?.aborted) {
          throw new DOMException('Upload cancelled', 'AbortError')
        }
        await delay(140)
        if (input.signal?.aborted) {
          throw new DOMException('Upload cancelled', 'AbortError')
        }
        input.onProgress?.(percent)
      }

      const bucket = getProjectBucket(projectId)
      const now = new Date().toISOString()
      const objectUrl = URL.createObjectURL(input.file)
      const isImage = input.file.type.startsWith('image/')
      const created: DocFile = {
        id: `${projectId}-file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        projectId,
        folderId: input.folderId,
        name: input.file.name,
        mimeType: input.file.type || 'application/octet-stream',
        size: input.file.size,
        url: objectUrl,
        thumbnailUrl: isImage ? objectUrl : null,
        uploadedBy: 'You',
        createdAt: now,
        updatedAt: now,
      }
      bucket.files = [created, ...bucket.files]
      bucket.folders = recalculateFolderCounts(bucket)
      return created
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
    },
  })
}

export function useRenameProjectFile(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (input: {
      fileId: string
      name: string
    }): Promise<DocFile> => {
      await delay(150)
      const trimmed = input.name.trim()
      if (!trimmed) {
        throw new Error('File name is required')
      }
      const bucket = getProjectBucket(projectId)
      const target = bucket.files.find((item) => item.id === input.fileId)
      if (!target) {
        throw new Error('File not found')
      }
      const updated: DocFile = {
        ...target,
        name: trimmed,
        updatedAt: new Date().toISOString(),
      }
      bucket.files = bucket.files.map((item) =>
        item.id === input.fileId ? updated : item
      )
      return updated
    },
    onMutate: async (input) => {
      await queryClient.cancelQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      const previousFiles = queryClient.getQueryData<DocFile[]>(
        projectDocsKeys.files(projectId)
      )
      if (previousFiles) {
        queryClient.setQueryData<DocFile[]>(
          projectDocsKeys.files(projectId),
          previousFiles.map((item) =>
            item.id === input.fileId
              ? { ...item, name: input.name.trim() }
              : item
          )
        )
      }
      return { previousFiles }
    },
    onError: (error: Error, _variables, context) => {
      if (context?.previousFiles) {
        queryClient.setQueryData(
          projectDocsKeys.files(projectId),
          context.previousFiles
        )
      }
      showToast({
        title: 'Could not rename file',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
    onSuccess: (file) => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      showToast({
        title: 'File renamed',
        subTitle: `Renamed to "${file.name}".`,
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useMoveProjectFile(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (input: {
      fileId: string
      targetFolderId: string | null
    }): Promise<DocFile> => {
      await delay(160)
      const bucket = getProjectBucket(projectId)
      const target = bucket.files.find((item) => item.id === input.fileId)
      if (!target) {
        throw new Error('File not found')
      }
      const updated: DocFile = {
        ...target,
        folderId: input.targetFolderId,
        updatedAt: new Date().toISOString(),
      }
      bucket.files = bucket.files.map((item) =>
        item.id === input.fileId ? updated : item
      )
      bucket.folders = recalculateFolderCounts(bucket)
      return updated
    },
    onSuccess: (file) => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      showToast({
        title: 'File moved',
        subTitle: `"${file.name}" moved successfully.`,
        variant: 'success',
        duration: 2000,
      })
    },
    onError: (error: Error) => {
      showToast({
        title: 'Could not move file',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
  })
}

export function useDeleteProjectFile(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (fileId: string): Promise<void> => {
      await delay(160)
      const bucket = getProjectBucket(projectId)
      bucket.files = bucket.files.filter((item) => item.id !== fileId)
      bucket.folders = recalculateFolderCounts(bucket)
    },
    onMutate: async (fileId) => {
      await queryClient.cancelQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      const previousFiles = queryClient.getQueryData<DocFile[]>(
        projectDocsKeys.files(projectId)
      )
      if (previousFiles) {
        queryClient.setQueryData<DocFile[]>(
          projectDocsKeys.files(projectId),
          previousFiles.filter((item) => item.id !== fileId)
        )
      }
      return { previousFiles }
    },
    onError: (error: Error, _fileId, context) => {
      if (context?.previousFiles) {
        queryClient.setQueryData(
          projectDocsKeys.files(projectId),
          context.previousFiles
        )
      }
      showToast({
        title: 'Could not delete file',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectDocsKeys.project(projectId),
      })
      showToast({
        title: 'File deleted',
        subTitle: 'The attachment has been removed.',
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useDownloadProjectFile() {
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (file: DocFile): Promise<void> => {
      await delay(120)
      const anchor = document.createElement('a')
      if (file.url.startsWith('blob:') || file.url.startsWith('/')) {
        anchor.href = file.url
        anchor.download = file.name
        document.body.appendChild(anchor)
        anchor.click()
        document.body.removeChild(anchor)
        return
      }
      const blob = new Blob(
        [
          `File: ${file.name}\nType: ${file.mimeType}\nSize: ${file.size} bytes\nUploaded by: ${file.uploadedBy}\n`,
        ],
        { type: 'text/plain;charset=utf-8' }
      )
      const blobUrl = URL.createObjectURL(blob)
      anchor.href = blobUrl
      anchor.download = file.name
      document.body.appendChild(anchor)
      anchor.click()
      document.body.removeChild(anchor)
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
    },
    onSuccess: (_data, file) => {
      showToast({
        title: 'Download started',
        subTitle: file.name,
        variant: 'info',
        duration: 1800,
      })
    },
    onError: () => {
      showToast({
        title: 'Download failed',
        subTitle: 'Unable to download this file.',
        variant: 'error',
        duration: 2200,
      })
    },
  })
}
