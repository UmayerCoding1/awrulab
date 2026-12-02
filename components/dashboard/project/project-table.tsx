'use client'

import React from 'react'
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
} from '@/components/ui/table'
import { format } from 'date-fns'
import { projects } from '@/lib/mock-data'
import useProject from '@/hooks/useProject'
import { IProject } from '.'
import { LinkIcon, Pin, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { UseTorph } from '@/components/torph'
import Link from 'next/link'

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
        case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'In Progress':
        case 'Active': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
        case 'Planning': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
        case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
        case 'On Hold': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
}

export function ProjectTable() {
    const { ProjectData, isLoading, projectRefetch } = useProject();

    if (isLoading) {
        return (
            <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Project</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Client</TableHead>
                            <TableHead>Start Date</TableHead>
                            <TableHead>End Date</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Created</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell colSpan={8} className="text-center py-8">
                                Loading...
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        )
    }

    return (
        <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead></TableHead>
                        <TableHead>Project</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Start Date</TableHead>
                        <TableHead>End Date</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ProjectData.map((project: IProject) => (
                        <TableRow key={project.id}>
                            <TableCell>
                                {project.isPinned ? (
                                    <Image
                                        src="/assets/icons/pin.svg"
                                        alt="Pin"
                                        width={14}
                                        height={14}
                                        className="cursor-pointer rotate-90"
                                    />
                                ) : (
                                    <Image
                                        src="/assets/icons/unpin.svg"
                                        alt="Pin"
                                        width={14}
                                        height={14}
                                        className="cursor-pointer rotate-90"
                                    />
                                )}
                            </TableCell>
                            <TableCell className="font-medium">
                                <div>
                                    <p>{project.name}</p>
                                    {project.description && (
                                        <p className="text-xs text-muted-foreground truncate max-w-xs">
                                            {project.description}
                                        </p>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell>{project.category}</TableCell>
                            <TableCell>{project.client.name}</TableCell>
                            <TableCell>{project.startDate ? format(project.startDate, 'MMM d, yyyy') : '—'}</TableCell>
                            <TableCell>
                                {project.endDate ? format(project.endDate, 'MMM d, yyyy') : '—'}
                            </TableCell>
                            <TableCell>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                                    <UseTorph>{project.priority}</UseTorph>
                                </span>
                            </TableCell>
                            <TableCell>
                                
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                                    <UseTorph>{project.status}</UseTorph>
                                </span>
                            </TableCell>
                            <TableCell>{format(project.createdAt, 'MMM d, yyyy')}</TableCell>
                            <TableCell className="flex gap-2 items-center justify-center">
                               <Link href={`/dashboard/projects/${project.id}`}><LinkIcon className="w-4 h-4"/></Link>
                                <Trash2 className="w-4 h-4"/>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}