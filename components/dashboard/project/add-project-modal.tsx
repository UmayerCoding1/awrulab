'use client'

import React from 'react'
import { User, ChevronDown, ImagePlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { projects } from '@/lib/mock-data'

export enum ProjectPriority {
    lowest = 'lowest',
    low = 'low',
    medium = 'medium',
    high = 'high',
    highest = 'highest',
    urgent = 'urgent',
}

interface AddProjectModalProps {
    openAddProjectModal: React.Dispatch<React.SetStateAction<boolean>>
}

const clients = projects.reduce<{ id: string; name: string }[]>((acc, project) => {
    if (!acc.some((client) => client.id === project.client.id)) {
        acc.push(project.client)
    }
    return acc
}, [])

const priorities = Object.values(ProjectPriority)

const AddProjectModal = ({ openAddProjectModal }: AddProjectModalProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null)

    const [formData, setFormData] = React.useState({
        thumbnail: null as string | null,
        title: '',
        description: '',
        client: '',
        priority: ProjectPriority.medium,
        startDate: '',
        endDate: '',
    })

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleThumbnail = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setFormData((prev) => ({
            ...prev,
            thumbnail: URL.createObjectURL(file),
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(formData)
        openAddProjectModal(false)
    }

    return (
        <div
            onClick={() => openAddProjectModal(false)}
            className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-10 bg-black/10 backdrop-blur-[2px]"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-lg flex flex-col overflow-hidden max-h-[85vh]"
            >
                <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800">
                    <div>
                        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                            {formData.title || 'Add Project'}
                        </h2>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Add a new project to your workspace.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => openAddProjectModal(false)}
                        className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col overflow-y-auto">
                    <div className="p-4 flex flex-col items-center gap-2 border-b border-neutral-200 dark:border-neutral-800">
                        <label
                            htmlFor="project-thumbnail"
                            className="border border-dashed border-neutral-300 dark:border-neutral-700 rounded-xl flex items-center justify-center cursor-pointer w-40 h-32 overflow-hidden group"
                        >
                            {formData.thumbnail ? (
                                <img
                                    src={formData.thumbnail}
                                    alt="Project thumbnail preview"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="flex flex-col items-center gap-1 text-neutral-500 group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors">
                                    <ImagePlus className="size-6" />
                                    <span className="text-xs">Upload thumbnail</span>
                                </div>
                            )}
                        </label>
                        <input
                            ref={fileInputRef}
                            id="project-thumbnail"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleThumbnail}
                        />
                    </div>

                    <div className="p-4 space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Project Title</label>
                            <Input
                                name="title"
                                placeholder="Website Redesign"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Description</label>
                            <Textarea
                                name="description"
                                placeholder="Describe your project..."
                                value={formData.description}
                                onChange={handleChange}
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="p-4 space-y-4 border-t border-neutral-200 dark:border-neutral-800">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Client</label>
                            <DropdownMenu>
                                <DropdownMenuTrigger className="w-full">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="w-full justify-start gap-2"
                                    >
                                        <User size={16} />
                                        <span>{formData.client || 'Client'}</span>
                                        <ChevronDown size={16} className="ml-auto" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="start"
                                    className="w-[var(--radix-dropdown-menu-trigger-width)]"
                                >
                                    {clients.map((client) => (
                                        <DropdownMenuItem
                                            key={client.id}
                                            className="cursor-pointer"
                                            onClick={() =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    client: client.name,
                                                }))
                                            }
                                        >
                                            {client.name}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Priority</label>
                            <DropdownMenu>
                                <DropdownMenuTrigger className="w-full">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="w-full justify-start gap-2 capitalize"
                                    >
                                        <span>{formData.priority}</span>
                                        <ChevronDown size={16} className="ml-auto" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="start"
                                    className="w-[var(--radix-dropdown-menu-trigger-width)]"
                                >
                                    {priorities.map((priority) => (
                                        <DropdownMenuItem
                                            key={priority}
                                            className="cursor-pointer capitalize"
                                            onClick={() =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    priority,
                                                }))
                                            }
                                        >
                                            {priority}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Start Date</label>
                                <Input
                                    name="startDate"
                                    type="date"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">End Date</label>
                                <Input
                                    name="endDate"
                                    type="date"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 p-4 border-t border-neutral-200 dark:border-neutral-800">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => openAddProjectModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit">Create</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddProjectModal