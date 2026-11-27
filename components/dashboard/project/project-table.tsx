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
                        <TableHead>Updated</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {projects.map((project) => (
                        <TableRow key={project.id}>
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
                            <TableCell>{format(project.startDate, 'MMM d, yyyy')}</TableCell>
                            <TableCell>
                                {project.endDate ? format(project.endDate, 'MMM d, yyyy') : '—'}
                            </TableCell>
                            <TableCell>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                                    {project.priority}
                                </span>
                            </TableCell>
                            <TableCell>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                                    {project.status}
                                </span>
                            </TableCell>
                            <TableCell>{format(project.createdAt, 'MMM d, yyyy')}</TableCell>
                            <TableCell>{format(project.updatedAt, 'MMM d, yyyy')}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}