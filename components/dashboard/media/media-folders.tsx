import { FolderIcon } from '@/components/icons/folder';
import { folders } from '@/moke-data/media-data';
import React from 'react'



import Link from 'next/link';

// export const folders = [
//     { id: "1", name: "Company Assets", totalFile: 12, lastModified: "2 days ago" },
//     { id: "2", name: "Brand Identity", totalFile: 8, lastModified: "Today" },
//     { id: "3", name: "Images", totalFile: 24, lastModified: "Yesterday" },
//     { id: "4", name: "Videos", totalFile: 6, lastModified: "3 days ago" },
//     { id: "5", name: "Documents", totalFile: 15, lastModified: "5 days ago" },
//     { id: "6", name: "Logos", totalFile: 2, lastModified: "Today" },
//     { id: "7", name: "Marketing", totalFile: 18, lastModified: "1 day ago" },
//     { id: "8", name: "Social Media", totalFile: 32, lastModified: "4 hours ago" },
//     { id: "9", name: "Presentations", totalFile: 7, lastModified: "6 days ago" },
//     { id: "10", name: "UI Designs", totalFile: 21, lastModified: "Yesterday" },
//     { id: "11", name: "Web Projects", totalFile: 14, lastModified: "2 days ago" },
//     { id: "12", name: "Templates", totalFile: 11, lastModified: "1 week ago" },
//     { id: "13", name: "Illustrations", totalFile: 19, lastModified: "3 days ago" },
//     { id: "14", name: "Product Photos", totalFile: 28, lastModified: "Today" },
//     { id: "15", name: "Audio Files", totalFile: 2, lastModified: "2 weeks ago" },
//     { id: "16", name: "Archives", totalFile: 10, lastModified: "1 month ago" },
//     { id: "17", name: "Client Projects", totalFile: 16, lastModified: "Yesterday" },
//     { id: "18", name: "Miscellaneous", totalFile: 4, lastModified: "1 week ago" },
// ]


export const MediaFolders = () => {
    return (
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-6 gap-4 sm:gap-6 px-6 py-6'>
            {folders.map((folder) => (
                <Link key={folder.id} href={`/dashboard/media/${folder.id}`} className='flex justify-center'>
                    <FolderIcon
                        id={folder.id}
                        name={folder.name}
                        totalFile={folder.totalFile}
                        lastModified={folder.lastModified}
                    />
                </Link>
            ))}
        </div>
    )
}