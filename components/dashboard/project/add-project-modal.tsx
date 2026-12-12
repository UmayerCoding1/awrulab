'use client'

import React, { useEffect, useRef, useState } from 'react'
import { User, ChevronsDown, ImagePlus, X, Tally2, ChevronDown, ChevronUp, ChevronsUp, AlertTriangle, CalendarIcon, Plus, Search, Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PrimaryButton } from '@/components/primary-button'
import { cn } from '@/lib/utils'
import useLeads from '@/hooks/useLeads'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { format } from "date-fns";
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer'
import { Lead } from '@/lib/lead-mock-data'
import { playSound } from '@/lib/sound'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useToast } from '@/provider/toster-provider'
import useProject from '@/hooks/useProject'
import { upload } from '@imagekit/next'
import { uploadSingleImageInImageKit } from '@/utils/uploadImageKit'


interface ImageKitAuth {
    token: string;
    expire: number;
    signature: string;
    publicKey: string;
}

export enum ProjectPriority {
    lowest = 'lowest',
    low = 'low',
    medium = 'medium',
    high = 'high',
    highest = 'highest',
    urgent = 'urgent',
}

export enum ProjectCategory {
    web = 'web',
    agent = 'agent',
    automation = 'automation',
}


export const getPriorityLabel = (priority: ProjectPriority) => {
    switch (priority) {
        case ProjectPriority.lowest:
            return <div className="flex items-center gap-1">
                <ChevronsDown size={13} className='text-orange-500  mb-0.5' />
                Lowest
            </div>
        case ProjectPriority.low:
            return <div className="flex items-center gap-1">
                <ChevronDown size={13} className='text-orange-500  mb-0.5' />
                Low
            </div>
        case ProjectPriority.medium:
            return <div className="flex items-center gap-1">
                <Tally2 size={13} className='text-orange-500 rotate-90 mt-1.5' />
                Medium
            </div>
        case ProjectPriority.high:
            return <div className="flex items-center gap-1">
                <ChevronUp size={13} className='text-orange-500  mb-0.5' />
                High
            </div>
        case ProjectPriority.highest:
            return <div className="flex items-center gap-1">
                <ChevronsUp size={13} className='text-orange-500  mb-0.5' />
                Highest
            </div>
        case ProjectPriority.urgent:
            return <div className="flex items-center gap-1">
                <AlertTriangle size={13} className='text-orange-500  mb-0.5' />
                Urgent
            </div>
        default:
            return 'Medium'
    }
}

interface AddProjectModalProps {
    openAddProjectModal: React.Dispatch<React.SetStateAction<boolean>>
}


const priorities = Object.values(ProjectPriority);



const AddProjectModal = ({ openAddProjectModal }: AddProjectModalProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [priority, setPriority] = useState<ProjectPriority>(ProjectPriority.medium);
    const [category, setCategory] = useState<ProjectCategory>(ProjectCategory.web);
    const [openClientSelect, setOpenClientSelect] = useState(false);
    const [openPriority, setOpenPriority] = useState(false);
    const [openCategory, setOpenCategory] = useState(false);
    const priorityRef = useRef<HTMLDivElement>(null);
    const categoryRef = useRef<HTMLDivElement>(null);
    const [client, setClient] = useState<{ id: string | undefined; name: string | undefined, avatar?: string } | null>(null)
    const [clientSearch, setClientSearch] = useState('')
    const { leads, onSearch } = useLeads();
    const { showToast } = useToast();
    const { projectRefetch } = useProject();
    const [isThumbnailUploading, setIsThumbnailUploading] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        thumbnail: '',
        name: '',
        description: '',
        clientId: '',
        priority: ProjectPriority.medium,
        category: ProjectCategory.web,
        startDate: new Date(),
        endDate: '',
    });

    useEffect(() => {
        if (!openPriority) return

        const handleClickOutside = (e: MouseEvent) => {
            if (priorityRef.current && !priorityRef.current.contains(e.target as Node)) {
                setOpenPriority(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [openPriority]);

    useEffect(() => {
        if (!openCategory) return

        const handleClickOutside = (e: MouseEvent) => {
            if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
                setOpenCategory(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [openCategory]);


    useEffect(() => {
        const timeout = setTimeout(() => {
            onSearch({ search: clientSearch.trim(), searchBy: ['name', 'email'] })
        }, 400)

        return () => clearTimeout(timeout)
    }, [clientSearch, onSearch])

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleThumbnail = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setIsThumbnailUploading(true)
            const result = await uploadSingleImageInImageKit(e.target.files?.[0] as File)
            if (!result) {
                return;
            }
            setIsThumbnailUploading(false)

            setFormData((prev) => ({
                ...prev,
                thumbnail: result.url as string,
            }))
        } catch (error) {
            setIsThumbnailUploading(false)
            console.error('Error uploading thumbnail:', error)
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault()
            const projectData = {
                ...formData,
                clientId: client?.id,
                category: category,
            }
            const response: ApiResponse = await axiosInstance.post('/project', projectData)
            if (!response.success) {
                showToast({ title: 'Failed to create project', subTitle: response.message || 'An error occurred while creating the project.', duration: 1500, variant: 'error' });
                throw new Error('Failed to create project')
            }

            showToast({ title: 'Project created successfully', subTitle: 'The project has been added to your list.', duration: 1500, variant: 'success' });
            projectRefetch()

        } catch (error) {
            showToast({ title: 'Failed to create project', subTitle: 'An error occurred while creating the project.', duration: 1500, variant: 'error' });
            console.error(error)
        } finally {
            openAddProjectModal(false)
        }
    }

    return (
        <div
            onClick={() => openAddProjectModal(false)}
            className="fixed top-0 left-0 w-full h-screen z-50 flex items-start justify-center p-4 pt-10 bg-black/20 backdrop-blur-[2px]"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className=" w-250 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-lg flex flex-col overflow-hidden p-4"
            >

                <form onSubmit={handleSubmit} className="flex flex-col overflow-y-auto gap-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="flex flex-col items-center gap-2">
                                <label
                                    htmlFor="project-thumbnail"
                                    className="border border-dashed border-neutral-300 dark:border-neutral-700 rounded-xl flex items-center justify-center cursor-pointer w-10 h-10 overflow-hidden group"
                                >{isThumbnailUploading ? <>
                                    <div className="flex flex-col items-center gap-1 ">
                                        <Loader2 className="size-4 animate-spin" />
                                    </div></> :
                                    <>
                                        {formData.thumbnail ? (
                                            <img
                                                src={formData.thumbnail}
                                                alt="Project thumbnail preview"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center gap-1 text-neutral-500 group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors">
                                                <ImagePlus className="size-4" />
                                            </div>
                                        )}
                                    </>
                                    }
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

                            <div>
                                <p className='text-neutral-500 font-medium'>{formData.name}</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => openAddProjectModal(false)}
                            className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
                        >
                            <X className="size-5" />
                        </button>
                    </div>


                    <div>
                        <div>

                            <Input
                                name="name"
                                placeholder="Project Title"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="border-none shadow-none placeholder:text-lg md:text-lg font-semibold dark:bg-transparent"
                            />
                        </div>

                        <div >
                            <Textarea
                                name="description"
                                placeholder="Add a description on your project....."
                                value={formData.description}
                                onChange={handleChange}
                                rows={5}
                                className="border-none shadow-none resize-none dark:bg-transparent"
                            />
                        </div>
                    </div>

                    <div className="p-4 flex items-center gap-4">
                        <div>
                            <Drawer
                                open={openClientSelect}
                                onOpenChange={setOpenClientSelect}
                                swipeDirection="right"
                            >
                                <DrawerTrigger render={
                                    <PrimaryButton
                                        type="button"
                                        variant="outline"
                                        className='min-h-8 h-8 rounded-md font-medium  ' childBtnStyleClass='rounded-md bg-transparent border-none font-medium '
                                    >
                                        {client?.avatar ? (
                                            <img src={client.avatar} alt={client.name} className="w-4 h-4 rounded-full" />
                                        ) : (
                                            <User size={13} />
                                        )}
                                        {client?.name ? client.name : 'Client'}
                                    </PrimaryButton>
                                } />

                                <DrawerContent>
                                    <div className="p-4 flex items-center justify-between gap-4 border-b">
                                        <div>
                                            <h2 className="text-lg font-semibold">Select Client</h2>
                                            <p className="text-sm text-muted-foreground">Choose a client for this project</p>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Plus size={13} onClick={() => setOpenClientSelect(false)} className="cursor-pointer text-muted-foreground" />
                                            <X size={13} onClick={() => setOpenClientSelect(false)} className="cursor-pointer text-muted-foreground" />
                                        </div>
                                    </div>

                                    <div className="p-4 border-b">
                                        <div className="flex items-center gap-2 border border-neutral-200 dark:border-neutral-800 rounded-lg px-3 h-9 bg-white dark:bg-neutral-900 focus-within:border-neutral-400 dark:focus-within:border-neutral-600 transition-colors">
                                            <Search size={13} className="text-neutral-400 dark:text-neutral-500 shrink-0" />
                                            <input
                                                type="text"
                                                value={clientSearch}
                                                onChange={(e) => setClientSearch(e.target.value)}
                                                className="h-full w-full outline-none text-xs font-medium text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 bg-transparent min-w-0"
                                                placeholder="Search by name or email..."
                                            />
                                        </div>
                                    </div>

                                    <div className="flex-1 overflow-y-auto p-2">
                                        {leads.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center py-10 gap-1 text-center">
                                                <p className="text-sm font-medium text-neutral-900 dark:text-white">No clients found</p>
                                                <p className="text-xs text-neutral-500 dark:text-neutral-400">Try adjusting your search.</p>
                                            </div>
                                        ) : (
                                            leads.map((lead: Lead) => (
                                                <button
                                                    key={lead.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setClient({ id: lead.id || undefined, name: lead.name, avatar: lead.avatar || undefined })
                                                        setOpenClientSelect(false)
                                                    }}
                                                    className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-left"
                                                >
                                                    {lead.avatar ? (
                                                        <img src={lead.avatar} alt={lead.name} className="size-8 rounded-full object-cover shrink-0" />
                                                    ) : (
                                                        <div className="size-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0">
                                                            <User size={14} className="text-neutral-500 dark:text-neutral-400" />
                                                        </div>
                                                    )}
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">{lead.name}</p>
                                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{lead.email}</p>
                                                    </div>
                                                </button>
                                            ))
                                        )}
                                    </div>
                                </DrawerContent>
                            </Drawer>
                        </div>

                        <div className="" ref={priorityRef}>
                            <PrimaryButton
                                type="button"
                                variant="outline"
                                onClick={() => setOpenPriority((prev) => !prev)}
                                className='min-h-8 h-8 rounded-md font-normal'
                                childBtnStyleClass='rounded-md bg-transparent border-none font-normal hover:bg-transparent'
                            >
                                {getPriorityLabel(priority)}
                                <ChevronDown
                                    size={13}
                                    className={cn(
                                        'text-neutral-400 transition-transform duration-200',
                                        openPriority && 'rotate-180'
                                    )}
                                />
                            </PrimaryButton>

                            {
                                openPriority && <div
                                    className={cn(
                                        'absolute z-999 mt-1 w-44 origin-top rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-md p-1 transition-all duration-150',

                                    )}
                                >
                                    {priorities.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => {
                                                setPriority(option)
                                                setOpenPriority(false)
                                            }}
                                            className={cn(
                                                'w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-sm transition-colors',
                                                priority === option
                                                    ? 'bg-neutral-100 dark:bg-neutral-800'
                                                    : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                                            )}
                                        >
                                            <span className="flex items-center gap-2">
                                                <span className={cn('size-2 rounded-full shrink-0')} />
                                                {getPriorityLabel(option)}
                                            </span>
                                            {priority === option && (
                                                <Check size={13} className="text-primary shrink-0" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            }
                        </div>

                        <div className="" ref={categoryRef}>
                            <PrimaryButton
                                type="button"
                                variant="outline"
                                onClick={() => setOpenCategory((prev) => !prev)}
                                className='min-h-8 h-8 rounded-md font-normal'
                                childBtnStyleClass='rounded-md bg-transparent border-none font-normal hover:bg-transparent'
                            >
                                {category}
                                <ChevronDown
                                    size={13}
                                    className={cn(
                                        'text-neutral-400 transition-transform duration-200',
                                        openCategory && 'rotate-180'
                                    )}
                                />
                            </PrimaryButton>

                            {
                                openCategory && <div
                                    className={cn(
                                        'absolute z-999 mt-1 w-44 origin-top rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-md p-1 transition-all duration-150',

                                    )}
                                >
                                    {Object.values(ProjectCategory).map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => {
                                                setCategory(option)
                                                setOpenCategory(false)
                                            }}
                                            className={cn(
                                                'w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-sm transition-colors',
                                                category === option
                                                    ? 'bg-neutral-100 dark:bg-neutral-800'
                                                    : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                                            )}
                                        >
                                            <span className="flex items-center gap-2">
                                                {option}
                                            </span>
                                            {category === option && (
                                                <Check size={13} className="text-primary shrink-0" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            }
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="">
                                <DatePicker
                                    value={formData.endDate ? new Date(formData.endDate) : undefined}
                                    onChange={(date) => setFormData({ ...formData, endDate: date?.toISOString() || '' })}
                                    placeholder="Due Date"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 py-2 border-t border-neutral-200 dark:border-neutral-800">
                        <PrimaryButton
                            type="button"
                            variant="outline"
                            onClick={() => {
                                playSound('tap');
                                openAddProjectModal(false);
                            }}
                            className='min-h-8 h-8 rounded-md' childBtnStyleClass='rounded-md'
                        >
                            Cancel
                        </PrimaryButton>

                        <PrimaryButton onClick={() => playSound('tap')} type="submit" className='min-h-8 h-8 rounded-md' childBtnStyleClass='rounded-md'>
                            Create
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddProjectModal;





interface DatePickerProps {
    value?: Date;
    onChange: (date: Date | undefined) => void;
    placeholder?: string;
    className?: string;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export function DatePicker({
    value,
    onChange,
    placeholder = "Due Date",
    className,
    open,
    onOpenChange,
}: DatePickerProps) {
    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger>
                <Button
                    variant="outline"
                    className={cn(className, "w-full justify-between font-normal min-h-8 h-8")}
                >
                    <CalendarIcon className="h-4 w-4 opacity-50" />
                    {value ? format(value, "P") : placeholder}
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="start" onPointerDown={(e) => {
                e.preventDefault()
            }}>
                <Calendar
                    mode="single"
                    selected={value}
                    onSelect={onChange}
                />
            </PopoverContent>
        </Popover>
    );
}
