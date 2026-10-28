'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import {
    ArrowLeft,
    Search,
    Grid,
    List,
    Download,
    Copy,
    Check,
    Eye,
    UploadCloud,
    Folder as FolderIconLucide,
    X,
    Filter,
    HardDrive,
    Calendar,
    ArrowUpDown,
    Plus,
} from 'lucide-react'
import type { Folder, MediaFile } from '@/moke-data/media-data'
import {
    MediaFileTypeIcon,
    MediaFileTypeBadge,
    MediaFileTypeBox,
    getFileTypeMeta,
    type MainFileType,
} from './media-file-icon'
import { PrimaryButton } from '@/components/primary-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogTrigger,
    DialogClose,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface MediaFolderViewProps {
    folder: Folder
    allFolders?: Folder[]
}

type SortOption = 'name-asc' | 'name-desc' | 'size-desc' | 'size-asc' | 'date-desc' | 'date-asc'

const formatBytes = (bytes: number): string => {
    if (!bytes || bytes === 0) return '0 B'
    const units = ['B', 'KB', 'MB', 'GB', 'TB']
    const index = Math.min(
        Math.floor(Math.log(bytes) / Math.log(1024)),
        units.length - 1
    )
    return `${(bytes / 1024 ** index).toFixed(1)} ${units[index]}`
}

const formatDate = (isoString?: string): string => {
    if (!isoString) return 'Recent'
    try {
        const date = new Date(isoString)
        if (isNaN(date.getTime())) return isoString
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        })
    } catch {
        return 'Recent'
    }
}

const getExtension = (name: string): string => {
    const parts = name.split('.')
    return parts.length > 1 ? parts.pop()?.toUpperCase() || '' : ''
}

export function MediaFolderView({ folder, allFolders = [] }: MediaFolderViewProps) {
    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState<string>('all')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const [sortBy, setSortBy] = useState<SortOption>('date-desc')
    const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null)
    const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
    const [isUploadOpen, setIsUploadOpen] = useState(false)
    const [newFileName, setNewFileName] = useState('')
    const [newFileType, setNewFileType] = useState<'image' | 'video' | 'document' | 'audio' | 'archive'>('image')
    const [localFiles, setLocalFiles] = useState<MediaFile[]>(folder.media || [])

    const totalFolderBytes = useMemo(() => {
        return localFiles.reduce((acc, file) => acc + (file.size || 0), 0)
    }, [localFiles])

    const countsByType = useMemo(() => {
        const counts: Record<string, number> = {
            all: localFiles.length,
            image: 0,
            video: 0,
            document: 0,
            audio: 0,
            archive: 0,
        }
        for (const file of localFiles) {
            if (counts[file.fileType] !== undefined) {
                counts[file.fileType]++
            }
        }
        return counts
    }, [localFiles])

    const filterOptions: { id: string; label: string; type?: MainFileType }[] = [
        { id: 'all', label: 'All Files' },
        { id: 'image', label: 'Images', type: 'image' },
        { id: 'video', label: 'Videos', type: 'video' },
        { id: 'document', label: 'Documents', type: 'document' },
        { id: 'audio', label: 'Audio', type: 'audio' },
        { id: 'archive', label: 'Archives', type: 'archive' },
    ]

    const filteredFiles = useMemo(() => {
        let result = localFiles.filter((file) => {
            const matchesType =
                activeFilter === 'all' || file.fileType === activeFilter

            const query = searchQuery.trim().toLowerCase()
            if (!query) return matchesType

            const matchesName = file.name.toLowerCase().includes(query)
            const matchesMime = file.mimeType.toLowerCase().includes(query)
            const matchesTags = file.tags?.some((t) => t.toLowerCase().includes(query))

            return matchesType && (matchesName || matchesMime || matchesTags)
        })

        result.sort((a, b) => {
            switch (sortBy) {
                case 'name-asc':
                    return a.name.localeCompare(b.name)
                case 'name-desc':
                    return b.name.localeCompare(a.name)
                case 'size-desc':
                    return b.size - a.size
                case 'size-asc':
                    return a.size - b.size
                case 'date-desc':
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                case 'date-asc':
                    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
                default:
                    return 0
            }
        })

        return result
    }, [localFiles, activeFilter, searchQuery, sortBy])

    const handleCopyUrl = (url: string) => {
        navigator.clipboard.writeText(url)
        setCopiedUrl(url)
        setTimeout(() => {
            setCopiedUrl(null)
        }, 2000)
    }

    const handleAddSimulatedFile = () => {
        if (!newFileName.trim()) return

        const mimeMap: Record<string, string> = {
            image: 'image/png',
            video: 'video/mp4',
            document: 'application/pdf',
            audio: 'audio/mpeg',
            archive: 'application/zip',
        }

        const newFile: MediaFile = {
            id: `${folder.id}-media-${Date.now()}`,
            name: newFileName.trim(),
            fileType: newFileType,
            mimeType: mimeMap[newFileType] || 'application/octet-stream',
            size: Math.floor(Math.random() * 5000000) + 100000,
            url: `/uploads/${folder.id}/${newFileName.trim()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            tags: [folder.name.toLowerCase().replace(/\s+/g, '-')],
        }

        setLocalFiles((prev) => [newFile, ...prev])
        setNewFileName('')
        setIsUploadOpen(false)
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <div className="border-b bg-card/50 backdrop-blur-sm px-4 sm:px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/dashboard/media"
                            className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            aria-label="Back to folders"
                        >
                            <ArrowLeft className="size-4" />
                        </Link>

                        <div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                                <Link
                                    href="/dashboard/media"
                                    className="hover:text-foreground transition-colors"
                                >
                                    Media
                                </Link>
                                <span>/</span>
                                <span className="text-foreground font-semibold">
                                    {folder.name}
                                </span>
                            </div>

                            <div className="flex items-center gap-3 mt-1">
                                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                                    {folder.name}
                                </h1>
                                <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                                    {localFiles.length} files
                                </span>
                                <span className="hidden sm:inline-flex items-center gap-1 text-xs text-muted-foreground">
                                    <HardDrive className="size-3" />
                                    {formatBytes(totalFolderBytes)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                            <DialogTrigger
                                render={
                                    <PrimaryButton
                                        className="h-9 min-h-9 px-3 rounded-lg text-xs sm:text-sm"
                                        childBtnStyleClass="rounded-lg px-3"
                                    >
                                        <Plus className="size-4" />
                                        Upload File
                                    </PrimaryButton>
                                }
                            />
                            <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                    <div className="flex items-center gap-3 mb-1">
                                        <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                            <UploadCloud className="size-5" />
                                        </div>
                                        <div>
                                            <DialogTitle className="text-base">Upload to {folder.name}</DialogTitle>
                                            <DialogDescription className="text-xs mt-0.5">
                                                Add a new asset with its designated main type.
                                            </DialogDescription>
                                        </div>
                                    </div>
                                </DialogHeader>

                                <div className="space-y-4 py-2">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="file-name" className="text-xs font-medium">
                                            File Name
                                        </Label>
                                        <Input
                                            id="file-name"
                                            placeholder="e.g. project-presentation.pdf"
                                            value={newFileName}
                                            onChange={(e) => setNewFileName(e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label className="text-xs font-medium">
                                            Main File Type
                                        </Label>
                                        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                                            {(['image', 'video', 'document', 'audio', 'archive'] as const).map((type) => {
                                                const meta = getFileTypeMeta(type)
                                                const Icon = meta.icon
                                                const isSelected = newFileType === type
                                                return (
                                                    <button
                                                        key={type}
                                                        type="button"
                                                        onClick={() => setNewFileType(type)}
                                                        className={cn(
                                                            'flex flex-col items-center justify-center p-2 rounded-lg border text-xs font-medium transition-all gap-1.5',
                                                            isSelected
                                                                ? 'border-primary bg-primary/10 text-primary ring-2 ring-primary/20'
                                                                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
                                                        )}
                                                    >
                                                        <Icon className="size-4" />
                                                        <span className="capitalize">{type}</span>
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>

                                <DialogFooter>
                                    <DialogClose render={<Button variant="outline" size="sm" />}>
                                        Cancel
                                    </DialogClose>
                                    <Button
                                        size="sm"
                                        disabled={!newFileName.trim()}
                                        onClick={handleAddSimulatedFile}
                                    >
                                        Add File
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
                        {filterOptions.map((filter) => {
                            const isActive = activeFilter === filter.id
                            const count = countsByType[filter.id] ?? 0

                            return (
                                <button
                                    key={filter.id}
                                    type="button"
                                    onClick={() => setActiveFilter(filter.id)}
                                    className={cn(
                                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 border',
                                        isActive
                                            ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                                            : 'bg-background text-muted-foreground border-border hover:bg-muted hover:text-foreground'
                                    )}
                                >
                                    {filter.type && (
                                        <MediaFileTypeIcon
                                            type={filter.type}
                                            size={13}
                                            className={isActive ? 'text-primary-foreground' : undefined}
                                        />
                                    )}
                                    <span>{filter.label}</span>
                                    <span
                                        className={cn(
                                            'rounded-full px-1.5 py-0.2 text-[10px] font-semibold tabular-nums',
                                            isActive
                                                ? 'bg-primary-foreground/20 text-primary-foreground'
                                                : 'bg-muted text-muted-foreground'
                                        )}
                                    >
                                        {count}
                                    </span>
                                </button>
                            )
                        })}
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                            <Input
                                placeholder="Search in this folder..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-8 pl-8 pr-7 text-xs bg-background"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="size-3" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-1 border rounded-lg p-0.5 bg-background shrink-0">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as SortOption)}
                                className="h-7 px-2 text-xs bg-transparent border-0 outline-none text-muted-foreground hover:text-foreground cursor-pointer"
                                aria-label="Sort files"
                            >
                                <option value="date-desc">Newest First</option>
                                <option value="date-asc">Oldest First</option>
                                <option value="name-asc">Name (A-Z)</option>
                                <option value="name-desc">Name (Z-A)</option>
                                <option value="size-desc">Size (Large)</option>
                                <option value="size-asc">Size (Small)</option>
                            </select>
                        </div>

                        <div className="flex items-center border rounded-lg p-0.5 bg-background shrink-0">
                            <button
                                type="button"
                                onClick={() => setViewMode('grid')}
                                className={cn(
                                    'p-1.5 rounded-md transition-colors',
                                    viewMode === 'grid'
                                        ? 'bg-muted text-foreground'
                                        : 'text-muted-foreground hover:text-foreground'
                                )}
                                aria-label="Grid view"
                            >
                                <Grid className="size-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setViewMode('list')}
                                className={cn(
                                    'p-1.5 rounded-md transition-colors',
                                    viewMode === 'list'
                                        ? 'bg-muted text-foreground'
                                        : 'text-muted-foreground hover:text-foreground'
                                )}
                                aria-label="List view"
                            >
                                <List className="size-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 p-4 sm:p-6">
                {filteredFiles.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="size-16 rounded-2xl bg-muted/60 flex items-center justify-center text-muted-foreground mb-4">
                            <Filter className="size-8 stroke-[1.5]" />
                        </div>
                        <h3 className="text-base font-semibold text-foreground">
                            No files found
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-sm mt-1">
                            {searchQuery || activeFilter !== 'all'
                                ? 'No assets matched your search query or filter criteria. Try resetting them.'
                                : 'This folder is currently empty. Upload files to get started.'}
                        </p>
                        {(searchQuery || activeFilter !== 'all') && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setSearchQuery('')
                                    setActiveFilter('all')
                                }}
                                className="mt-4 text-xs"
                            >
                                Reset Filters
                            </Button>
                        )}
                    </div>
                ) : viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
                        {filteredFiles.map((file) => {
                            const meta = getFileTypeMeta(file.fileType)
                            const ext = getExtension(file.name)

                            return (
                                <div
                                    key={file.id}
                                    className="group relative flex flex-col rounded-xl border border-border bg-card hover:border-foreground/20 hover:shadow-md transition-all duration-200 overflow-hidden"
                                >
                                    <div
                                        onClick={() => setSelectedFile(file)}
                                        className={cn(
                                            'relative h-36 w-full flex items-center justify-center cursor-pointer border-b border-border/50 overflow-hidden bg-linear-to-b',
                                            meta.softGradient
                                        )}
                                    >
                                        <div className="absolute top-2.5 left-2.5 z-10">
                                            <MediaFileTypeBadge
                                                type={file.fileType}
                                                size="sm"
                                            />
                                        </div>

                                        {ext && (
                                            <div className="absolute top-2.5 right-2.5 z-10 px-1.5 py-0.5 rounded bg-background/80 backdrop-blur-xs border text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                                                {ext}
                                            </div>
                                        )}

                                        <div className="transform transition-transform duration-300 group-hover:scale-110">
                                            <MediaFileTypeBox
                                                type={file.fileType}
                                                size="lg"
                                            />
                                        </div>

                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setSelectedFile(file)
                                                }}
                                                className="size-8 rounded-full bg-white text-neutral-900 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                                                aria-label="View details"
                                            >
                                                <Eye className="size-4" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    handleCopyUrl(file.url)
                                                }}
                                                className="size-8 rounded-full bg-white text-neutral-900 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                                                aria-label="Copy link"
                                            >
                                                {copiedUrl === file.url ? (
                                                    <Check className="size-4 text-emerald-600" />
                                                ) : (
                                                    <Copy className="size-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="p-3.5 flex flex-col flex-1 justify-between gap-2.5">
                                        <div>
                                            <p
                                                title={file.name}
                                                onClick={() => setSelectedFile(file)}
                                                className="text-xs font-semibold text-foreground line-clamp-1 cursor-pointer hover:text-primary transition-colors"
                                            >
                                                {file.name}
                                            </p>
                                            <div className="flex items-center gap-2 mt-1 text-[11px] text-muted-foreground">
                                                <span>{formatBytes(file.size)}</span>
                                                <span>•</span>
                                                <span>{formatDate(file.createdAt)}</span>
                                            </div>
                                        </div>

                                        {file.tags && file.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-1">
                                                {file.tags.slice(0, 2).map((tag, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-1.5 py-0.5 rounded bg-muted text-[10px] text-muted-foreground"
                                                    >
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div className="rounded-xl border border-border bg-card overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead className="border-b bg-muted/40 font-semibold text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3">File Name</th>
                                        <th className="px-4 py-3">Main Type</th>
                                        <th className="px-4 py-3">Size</th>
                                        <th className="px-4 py-3">Date Added</th>
                                        <th className="px-4 py-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {filteredFiles.map((file) => {
                                        const ext = getExtension(file.name)

                                        return (
                                            <tr
                                                key={file.id}
                                                onClick={() => setSelectedFile(file)}
                                                className="cursor-pointer transition-colors hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-3">
                                                        <MediaFileTypeBox
                                                            type={file.fileType}
                                                            size="sm"
                                                        />
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-1.5">
                                                                <p className="font-semibold text-foreground truncate max-w-xs sm:max-w-md">
                                                                    {file.name}
                                                                </p>
                                                                {ext && (
                                                                    <span className="px-1 py-0.2 rounded bg-muted border text-[9px] font-bold text-muted-foreground uppercase">
                                                                        {ext}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-[11px] text-muted-foreground truncate">
                                                                {file.mimeType}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <MediaFileTypeBadge
                                                        type={file.fileType}
                                                        size="sm"
                                                    />
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap text-muted-foreground tabular-nums">
                                                    {formatBytes(file.size)}
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                    {formatDate(file.createdAt)}
                                                </td>
                                                <td className="px-4 py-3 text-right whitespace-nowrap">
                                                    <div
                                                        className="flex items-center justify-end gap-1"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedFile(file)}
                                                            className="p-1.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                                                            title="View details"
                                                        >
                                                            <Eye className="size-3.5" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleCopyUrl(file.url)}
                                                            className="p-1.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                                                            title="Copy file URL"
                                                        >
                                                            {copiedUrl === file.url ? (
                                                                <Check className="size-3.5 text-emerald-600" />
                                                            ) : (
                                                                <Copy className="size-3.5" />
                                                            )}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {selectedFile && (
                <Dialog
                    open={Boolean(selectedFile)}
                    onOpenChange={(open) => {
                        if (!open) setSelectedFile(null)
                    }}
                >
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <div className="flex items-center gap-3">
                                <MediaFileTypeBox
                                    type={selectedFile.fileType}
                                    size="md"
                                />
                                <div className="min-w-0 flex-1">
                                    <DialogTitle className="text-sm sm:text-base font-semibold truncate">
                                        {selectedFile.name}
                                    </DialogTitle>
                                    <DialogDescription className="text-xs truncate">
                                        {selectedFile.mimeType}
                                    </DialogDescription>
                                </div>
                            </div>
                        </DialogHeader>

                        <div className="space-y-4 py-2">
                            <div
                                className={cn(
                                    'w-full h-36 rounded-xl border flex flex-col items-center justify-center gap-2 bg-linear-to-b',
                                    getFileTypeMeta(selectedFile.fileType).softGradient
                                )}
                            >
                                <MediaFileTypeBox
                                    type={selectedFile.fileType}
                                    size="lg"
                                />
                                <MediaFileTypeBadge
                                    type={selectedFile.fileType}
                                    size="sm"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-xs">
                                <div className="p-2.5 rounded-lg border bg-muted/20">
                                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">
                                        Size
                                    </span>
                                    <span className="font-semibold text-foreground mt-0.5 block">
                                        {formatBytes(selectedFile.size)}
                                    </span>
                                </div>
                                <div className="p-2.5 rounded-lg border bg-muted/20">
                                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">
                                        Main Type
                                    </span>
                                    <span className="font-semibold text-foreground mt-0.5 block capitalize">
                                        {selectedFile.fileType}
                                    </span>
                                </div>
                                <div className="p-2.5 rounded-lg border bg-muted/20">
                                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">
                                        Created
                                    </span>
                                    <span className="font-semibold text-foreground mt-0.5 block">
                                        {formatDate(selectedFile.createdAt)}
                                    </span>
                                </div>
                                <div className="p-2.5 rounded-lg border bg-muted/20">
                                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">
                                        Folder
                                    </span>
                                    <span className="font-semibold text-foreground mt-0.5 block truncate">
                                        {folder.name}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <Label className="text-xs font-medium text-muted-foreground">
                                    File URL
                                </Label>
                                <div className="flex items-center gap-2">
                                    <Input
                                        readOnly
                                        value={selectedFile.url}
                                        className="h-8 text-xs font-mono bg-muted/40"
                                    />
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 shrink-0 text-xs gap-1.5"
                                        onClick={() => handleCopyUrl(selectedFile.url)}
                                    >
                                        {copiedUrl === selectedFile.url ? (
                                            <>
                                                <Check className="size-3.5 text-emerald-600" />
                                                Copied
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="size-3.5" />
                                                Copy
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </div>

                            {selectedFile.tags && selectedFile.tags.length > 0 && (
                                <div className="space-y-1">
                                    <Label className="text-xs font-medium text-muted-foreground">
                                        Tags
                                    </Label>
                                    <div className="flex flex-wrap gap-1.5">
                                        {selectedFile.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="px-2 py-0.5 rounded-md bg-muted text-xs text-muted-foreground"
                                            >
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <DialogFooter className="gap-2 sm:gap-0">
                            <DialogClose render={<Button variant="outline" size="sm" />}>
                                Close
                            </DialogClose>
                            <Button
                                size="sm"
                                className="gap-1.5"
                                onClick={() => handleCopyUrl(selectedFile.url)}
                            >
                                <Download className="size-3.5" />
                                Download Asset
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    )
}
