import type {
  DocBreadcrumbItem,
  DocFile,
  DocFileCategory,
  DocFolder,
} from '@/types/project-docs'

export const MAX_UPLOAD_FILE_SIZE_BYTES = 50 * 1024 * 1024

export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
  'text/plain',
  'text/markdown',
  'application/zip',
  'application/x-zip-compressed',
  'video/mp4',
  'video/webm',
  'video/quicktime',
])

export const ALLOWED_UPLOAD_EXTENSIONS = new Set([
  'jpg',
  'jpeg',
  'png',
  'webp',
  'gif',
  'svg',
  'pdf',
  'doc',
  'docx',
  'xls',
  'xlsx',
  'csv',
  'txt',
  'md',
  'zip',
  'mp4',
  'webm',
  'mov',
])

export function formatFileSize(bytes: number): string {
  if (bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  )
  const value = bytes / Math.pow(1024, exponent)
  return `${value >= 10 || exponent === 0 ? Math.round(value) : value.toFixed(1)} ${units[exponent]}`
}

export function getFileCategory(mimeType: string, fileName = ''): DocFileCategory {
  const mime = mimeType.toLowerCase()
  const ext = fileName.split('.').pop()?.toLowerCase() ?? ''

  if (mime.startsWith('image/') || ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'].includes(ext)) {
    return 'image'
  }
  if (mime === 'application/pdf' || ext === 'pdf') {
    return 'pdf'
  }
  if (
    mime.includes('spreadsheet') ||
    mime.includes('excel') ||
    mime === 'text/csv' ||
    ['xls', 'xlsx', 'csv'].includes(ext)
  ) {
    return 'spreadsheet'
  }
  if (
    mime.includes('wordprocessingml') ||
    mime === 'application/msword' ||
    mime.startsWith('text/') ||
    ['doc', 'docx', 'txt', 'md'].includes(ext)
  ) {
    return 'document'
  }
  if (
    mime.includes('zip') ||
    mime.includes('compressed') ||
    mime.includes('archive') ||
    ['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)
  ) {
    return 'archive'
  }
  if (mime.startsWith('video/') || ['mp4', 'webm', 'mov'].includes(ext)) {
    return 'video'
  }
  return 'other'
}

export function getFileTypeLabel(mimeType: string, fileName = ''): string {
  const ext = fileName.split('.').pop()?.toUpperCase()
  const category = getFileCategory(mimeType, fileName)
  if (category === 'pdf') return 'PDF'
  if (category === 'image') return ext ? `${ext} Image` : 'Image'
  if (category === 'spreadsheet') return ext ? `${ext} Sheet` : 'Spreadsheet'
  if (category === 'document') return ext ? `${ext} Doc` : 'Document'
  if (category === 'archive') return ext ? `${ext} Archive` : 'Archive'
  if (category === 'video') return ext ? `${ext} Video` : 'Video'
  return ext || 'File'
}

export function isPreviewableImage(mimeType: string, fileName = ''): boolean {
  return getFileCategory(mimeType, fileName) === 'image'
}

export function isPreviewablePdf(mimeType: string, fileName = ''): boolean {
  return getFileCategory(mimeType, fileName) === 'pdf'
}

export function validateUploadFile(file: File): string | null {
  if (file.size > MAX_UPLOAD_FILE_SIZE_BYTES) {
    return `Exceeds ${formatFileSize(MAX_UPLOAD_FILE_SIZE_BYTES)} size limit`
  }
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  const mimeAllowed = file.type ? ALLOWED_UPLOAD_MIME_TYPES.has(file.type) : false
  const extAllowed = ext ? ALLOWED_UPLOAD_EXTENSIONS.has(ext) : false
  if (!mimeAllowed && !extAllowed) {
    return 'Unsupported file type'
  }
  return null
}

export function buildBreadcrumbTrail(
  folders: DocFolder[],
  currentFolderId: string | null
): DocBreadcrumbItem[] {
  const trail: DocBreadcrumbItem[] = [{ id: null, name: 'Project Attachments' }]
  if (!currentFolderId) return trail

  const byId = new Map(folders.map((folder) => [folder.id, folder]))
  const chain: DocBreadcrumbItem[] = []
  const visited = new Set<string>()

  let cursor: string | null = currentFolderId
  while (cursor && !visited.has(cursor)) {
    visited.add(cursor)
    const found = byId.get(cursor)
    if (!found) break
    chain.unshift({ id: found.id, name: found.name })
    cursor = found.parentId
  }

  return [...trail, ...chain]
}

export function getDescendantFolderIds(
  folders: DocFolder[],
  rootFolderId: string
): Set<string> {
  const descendants = new Set<string>([rootFolderId])
  let added = true

  while (added) {
    added = false
    for (const folder of folders) {
      if (
        folder.parentId &&
        descendants.has(folder.parentId) &&
        !descendants.has(folder.id)
      ) {
        descendants.add(folder.id)
        added = true
      }
    }
  }

  return descendants
}

export function createInitialMockDocs(projectId: string): {
  folders: DocFolder[]
  files: DocFile[]
} {
  const folders: DocFolder[] = [
    {
      id: `${projectId}-fld-design`,
      projectId,
      parentId: null,
      name: 'Design',
      itemCount: 3,
      createdAt: '2026-11-12T09:00:00.000Z',
      updatedAt: '2026-12-05T14:20:00.000Z',
    },
    {
      id: `${projectId}-fld-specs`,
      projectId,
      parentId: null,
      name: 'Specs & Architecture',
      itemCount: 2,
      createdAt: '2026-11-10T11:30:00.000Z',
      updatedAt: '2026-12-04T10:15:00.000Z',
    },
    {
      id: `${projectId}-fld-assets`,
      projectId,
      parentId: null,
      name: 'Brand Assets',
      itemCount: 2,
      createdAt: '2026-11-14T16:10:00.000Z',
      updatedAt: '2026-12-03T17:45:00.000Z',
    },
    {
      id: `${projectId}-fld-ui`,
      projectId,
      parentId: `${projectId}-fld-design`,
      name: 'UI',
      itemCount: 2,
      createdAt: '2026-11-15T10:00:00.000Z',
      updatedAt: '2026-12-05T14:20:00.000Z',
    },
    {
      id: `${projectId}-fld-homepage`,
      projectId,
      parentId: `${projectId}-fld-ui`,
      name: 'Homepage',
      itemCount: 2,
      createdAt: '2026-11-18T13:15:00.000Z',
      updatedAt: '2026-12-06T09:10:00.000Z',
    },
  ]

  const files: DocFile[] = [
    {
      id: `${projectId}-file-brief`,
      projectId,
      folderId: null,
      name: 'Project-Requirements-Brief.pdf',
      mimeType: 'application/pdf',
      size: 1843200,
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      uploadedBy: 'Sarah Chen',
      createdAt: '2026-11-09T08:40:00.000Z',
      updatedAt: '2026-12-06T11:25:00.000Z',
    },
    {
      id: `${projectId}-file-budget`,
      projectId,
      folderId: null,
      name: 'Milestone-Schedule-Q4.xlsx',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      size: 428600,
      url: '#milestone-schedule-q4',
      uploadedBy: 'Alex Rivera',
      createdAt: '2026-11-11T15:05:00.000Z',
      updatedAt: '2026-12-05T16:40:00.000Z',
    },
    {
      id: `${projectId}-file-sow`,
      projectId,
      folderId: null,
      name: 'Statement-of-Work-v2.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      size: 912400,
      url: '#statement-of-work-v2',
      uploadedBy: 'Sarah Chen',
      createdAt: '2026-11-13T12:20:00.000Z',
      updatedAt: '2026-12-02T09:30:00.000Z',
    },
    {
      id: `${projectId}-file-demo`,
      projectId,
      folderId: null,
      name: 'Agent-Workflow-Walkthrough.mp4',
      mimeType: 'video/mp4',
      size: 14680064,
      url: '/assets/ai-agent-video.mp4',
      uploadedBy: 'Marcus Vance',
      createdAt: '2026-11-22T14:50:00.000Z',
      updatedAt: '2026-12-04T18:10:00.000Z',
    },
    {
      id: `${projectId}-file-design-system`,
      projectId,
      folderId: `${projectId}-fld-design`,
      name: 'Design-Tokens-Reference.pdf',
      mimeType: 'application/pdf',
      size: 2457600,
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      uploadedBy: 'Elena Rostova',
      createdAt: '2026-11-16T11:00:00.000Z',
      updatedAt: '2026-12-05T14:20:00.000Z',
    },
    {
      id: `${projectId}-file-tokens-zip`,
      projectId,
      folderId: `${projectId}-fld-design`,
      name: 'Figma-Export-Icons.zip',
      mimeType: 'application/zip',
      size: 6291456,
      url: '#figma-export-icons',
      uploadedBy: 'Elena Rostova',
      createdAt: '2026-11-19T09:45:00.000Z',
      updatedAt: '2026-12-01T10:15:00.000Z',
    },
    {
      id: `${projectId}-file-ui-preview`,
      projectId,
      folderId: `${projectId}-fld-ui`,
      name: 'Dashboard-Component-Kit.png',
      mimeType: 'image/png',
      size: 1345200,
      url: '/assets/web-service.png',
      thumbnailUrl: '/assets/web-service.png',
      uploadedBy: 'Elena Rostova',
      createdAt: '2026-11-20T14:15:00.000Z',
      updatedAt: '2026-12-05T13:05:00.000Z',
    },
    {
      id: `${projectId}-file-hero-light`,
      projectId,
      folderId: `${projectId}-fld-homepage`,
      name: 'Homepage-Hero-Concept.png',
      mimeType: 'image/png',
      size: 2150400,
      url: '/assets/bg/project-client-details.png',
      thumbnailUrl: '/assets/bg/project-client-details.png',
      uploadedBy: 'Elena Rostova',
      createdAt: '2026-11-24T16:30:00.000Z',
      updatedAt: '2026-12-06T09:10:00.000Z',
    },
    {
      id: `${projectId}-file-hero-copy`,
      projectId,
      folderId: `${projectId}-fld-homepage`,
      name: 'Homepage-Copy-Deck.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      size: 540200,
      url: '#homepage-copy-deck',
      uploadedBy: 'Sarah Chen',
      createdAt: '2026-11-25T10:05:00.000Z',
      updatedAt: '2026-12-05T17:20:00.000Z',
    },
    {
      id: `${projectId}-file-api-spec`,
      projectId,
      folderId: `${projectId}-fld-specs`,
      name: 'API-Contract-v1.pdf',
      mimeType: 'application/pdf',
      size: 1620000,
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      uploadedBy: 'Marcus Vance',
      createdAt: '2026-11-17T12:00:00.000Z',
      updatedAt: '2026-12-04T10:15:00.000Z',
    },
    {
      id: `${projectId}-file-schema-notes`,
      projectId,
      folderId: `${projectId}-fld-specs`,
      name: 'Database-Migration-Plan.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      size: 780400,
      url: '#database-migration-plan',
      uploadedBy: 'Marcus Vance',
      createdAt: '2026-11-21T15:30:00.000Z',
      updatedAt: '2026-12-03T11:45:00.000Z',
    },
    {
      id: `${projectId}-file-brand-cover`,
      projectId,
      folderId: `${projectId}-fld-assets`,
      name: 'Automation-Banner.jpg',
      mimeType: 'image/jpeg',
      size: 1120000,
      url: '/assets/automation.jpg',
      thumbnailUrl: '/assets/automation.jpg',
      uploadedBy: 'Alex Rivera',
      createdAt: '2026-11-15T13:20:00.000Z',
      updatedAt: '2026-12-03T17:45:00.000Z',
    },
    {
      id: `${projectId}-file-brand-pack`,
      projectId,
      folderId: `${projectId}-fld-assets`,
      name: 'Client-Brand-Guidelines.zip',
      mimeType: 'application/zip',
      size: 8940000,
      url: '#client-brand-guidelines',
      uploadedBy: 'Alex Rivera',
      createdAt: '2026-11-16T09:10:00.000Z',
      updatedAt: '2026-11-29T14:00:00.000Z',
    },
  ]

  return { folders, files }
}
