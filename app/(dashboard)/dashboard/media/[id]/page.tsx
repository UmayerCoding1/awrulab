import { getFolderById } from '@/moke-data/media-data';
import React from 'react'

export default async function MediaFoldersPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    if (!id) return <div>Loding.....</div>

    const folder = getFolderById(id);
    console.log(folder)
    return (
        <div>page: {id}</div>
    )
}
