import React from 'react'
import Link from 'next/link'
import { ArrowLeft, FolderX } from 'lucide-react'
import { getFolderById, folders, type Folder } from '@/moke-data/media-data'
import { MediaFolderView } from '@/components/dashboard/media/media-folder-view'
import { Button } from '@/components/ui/button'

export default async function MediaFoldersPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    if (!id) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <p className="text-sm text-muted-foreground">Loading folder details...</p>
            </div>
        )
    }

    if (id === 'all') {
        const allMedia = folders.flatMap((f) => f.media)
        const virtualAllFolder: Folder = {
            id: 'all',
            name: 'All Media Files',
            totalFile: allMedia.length,
            lastModified: 'Today',
            media: allMedia,
        }

        return <MediaFolderView folder={virtualAllFolder} allFolders={folders} />
    }

    const folder = getFolderById(id)

    if (!folder) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
                <div className="size-16 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-4">
                    <FolderX className="size-8 stroke-[1.5]" />
                </div>
                <h2 className="text-lg font-bold text-foreground">Folder Not Found</h2>
                <p className="text-sm text-muted-foreground max-w-sm mt-1 mb-6">
                    The media folder with ID &quot;{id}&quot; does not exist or may have been removed.
                </p>
                <Link href="/dashboard/media">
                    <Button variant="outline" size="sm" className="gap-2">
                        <ArrowLeft className="size-3.5" />
                        Back to All Media
                    </Button>
                </Link>
            </div>
        )
    }

    return <MediaFolderView folder={folder} allFolders={folders} />
}
