import React from 'react'
import {
    Video,
    FileText,
    Music,
    Archive,
    File,
    type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { DocumentIcon, ImageIcon, VideoIcon } from '@/components/svg'

export type MainFileType = 'image' | 'video' | 'document' | 'audio' | 'archive' | string

export interface FileTypeMeta {
    label: string
    icon: React.ReactNode
    textColor: string
    bgColor: string
    borderColor: string
    accentColor: string
    softGradient: string
}

const fileTypeConfig: Record<string, FileTypeMeta> = {
    image: {
        label: 'Image',
        icon: <ImageIcon />,
        textColor: 'text-violet-600 dark:text-violet-400',
        bgColor: 'bg-violet-500/10 dark:bg-violet-500/15',
        borderColor: 'border-violet-500/20 dark:border-violet-500/30',
        accentColor: 'bg-violet-500',
        softGradient: 'from-violet-500/15 via-violet-500/5 to-transparent',
    },
    video: {
        label: 'Video',
        icon: <VideoIcon />,
        textColor: 'text-blue-600 dark:text-blue-400',
        bgColor: 'bg-blue-500/10 dark:bg-blue-500/15',
        borderColor: 'border-blue-500/20 dark:border-blue-500/30',
        accentColor: 'bg-blue-500',
        softGradient: 'from-blue-500/15 via-blue-500/5 to-transparent',
    },
    document: {
        label: 'Document',
        icon: <DocumentIcon />,
        textColor: 'text-sky-600 dark:text-sky-400',
        bgColor: 'bg-sky-500/10 dark:bg-sky-500/15',
        borderColor: 'border-sky-500/20 dark:border-sky-500/30',
        accentColor: 'bg-sky-500',
        softGradient: 'from-sky-500/15 via-sky-500/5 to-transparent',
    },
    audio: {
        label: 'Audio',
        icon: <ImageIcon />,
        textColor: 'text-amber-600 dark:text-amber-400',
        bgColor: 'bg-amber-500/10 dark:bg-amber-500/15',
        borderColor: 'border-amber-500/20 dark:border-amber-500/30',
        accentColor: 'bg-amber-500',
        softGradient: 'from-amber-500/15 via-amber-500/5 to-transparent',
    },
    archive: {
        label: 'Archive',
        icon: <ImageIcon />,
        textColor: 'text-emerald-600 dark:text-emerald-400',
        bgColor: 'bg-emerald-500/10 dark:bg-emerald-500/15',
        borderColor: 'border-emerald-500/20 dark:border-emerald-500/30',
        accentColor: 'bg-emerald-500',
        softGradient: 'from-emerald-500/15 via-emerald-500/5 to-transparent',
    },
}

const defaultFileTypeMeta: FileTypeMeta = {
    label: 'File',
    icon: <File />,
    textColor: 'text-neutral-600 dark:text-neutral-400',
    bgColor: 'bg-neutral-500/10 dark:bg-neutral-500/15',
    borderColor: 'border-neutral-500/20 dark:border-neutral-500/30',
    accentColor: 'bg-neutral-500',
    softGradient: 'from-neutral-500/15 via-neutral-500/5 to-transparent',
}

export function getFileTypeMeta(type: MainFileType): FileTypeMeta {
    const key = (type || '').toLowerCase()
    return fileTypeConfig[key] || defaultFileTypeMeta
}

interface MediaFileTypeIconProps {
    type: MainFileType
    size?: number
    className?: string
}

// export function MediaFileTypeIcon({
//     type,
//     size = 18,
//     className,
// }: MediaFileTypeIconProps) {
//     const meta = getFileTypeMeta(type)
//     const IconComponent = meta.icon

//     return <IconComponent size={size} className={cn(meta.textColor, className)} />
// }

interface MediaFileTypeBadgeProps {
    type: MainFileType
    className?: string
    showLabel?: boolean
    size?: 'sm' | 'md'
}

export function MediaFileTypeBadge({
    type,
    className,
    showLabel = true,
    size = 'sm',
}: MediaFileTypeBadgeProps) {
    const meta = getFileTypeMeta(type)
    const IconComponent = meta.icon

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 font-medium rounded-md border shrink-0',
                meta.bgColor,
                meta.borderColor,
                meta.textColor,
                size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm',
                className
            )}
        >
            {IconComponent}
            {showLabel && <span>{meta.label}</span>}
        </span>
    )
}

interface MediaFileTypeBoxProps {
    type: MainFileType
    size?: 'sm' | 'md' | 'lg'
    className?: string
}

export function MediaFileTypeBox({
    type,
    size = 'md',
    className,
}: MediaFileTypeBoxProps) {
    const meta = getFileTypeMeta(type)
    const IconComponent = meta.icon

    const sizeClasses = {
        sm: 'size-8 rounded-lg',
        md: 'size-10 rounded-xl',
        lg: 'size-12 rounded-xl',
    }[size]

    const iconSizes = {
        sm: 16,
        md: 20,
        lg: 24,
    }[size]

    return (
        <div
            className={cn(
                'flex items-center justify-center  shrink-0 transition-transform duration-200',
                meta.bgColor,
                meta.borderColor,
                meta.textColor,
                sizeClasses,
                className
            )}
        >
            {IconComponent}
        </div>
    )
}
