import React from 'react'
import {
  File,
  FileArchive,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Image as ImageIcon,
  type LucideIcon,
} from 'lucide-react'
import { getFileCategory } from '@/lib/project-docs-mock'
import type { DocFileCategory } from '@/types/project-docs'
import { cn } from '@/lib/utils'

interface CategoryStyle {
  icon: LucideIcon
  wrapClass: string
}

const CATEGORY_STYLES: Record<DocFileCategory, CategoryStyle> = {
  image: {
    icon: ImageIcon,
    wrapClass:
      'bg-violet-50 text-violet-600 ring-violet-200/70 dark:bg-violet-950/50 dark:text-violet-400 dark:ring-violet-800/60',
  },
  pdf: {
    icon: FileText,
    wrapClass:
      'bg-rose-50 text-rose-600 ring-rose-200/70 dark:bg-rose-950/50 dark:text-rose-400 dark:ring-rose-800/60',
  },
  document: {
    icon: FileText,
    wrapClass:
      'bg-blue-50 text-blue-600 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60',
  },
  spreadsheet: {
    icon: FileSpreadsheet,
    wrapClass:
      'bg-emerald-50 text-emerald-600 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60',
  },
  archive: {
    icon: FileArchive,
    wrapClass:
      'bg-amber-50 text-amber-600 ring-amber-200/70 dark:bg-amber-950/50 dark:text-amber-400 dark:ring-amber-800/60',
  },
  video: {
    icon: FileVideo,
    wrapClass:
      'bg-sky-50 text-sky-600 ring-sky-200/70 dark:bg-sky-950/50 dark:text-sky-400 dark:ring-sky-800/60',
  },
  other: {
    icon: File,
    wrapClass:
      'bg-neutral-100 text-neutral-600 ring-neutral-200/80 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700',
  },
}

interface AttachmentFileIconProps {
  mimeType: string
  fileName?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function AttachmentFileIcon({
  mimeType,
  fileName = '',
  size = 'md',
  className,
}: AttachmentFileIconProps) {
  const category = getFileCategory(mimeType, fileName)
  const style = CATEGORY_STYLES[category]
  const Icon = style.icon

  const sizeClass =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-12 w-12 rounded-xl'
        : 'h-9 w-9 rounded-lg'

  const iconSizeClass =
    size === 'sm' ? 'size-4' : size === 'lg' ? 'size-6' : 'size-4.5'

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center ring-1',
        sizeClass,
        style.wrapClass,
        className
      )}
    >
      <Icon className={iconSizeClass} />
    </div>
  )
}
