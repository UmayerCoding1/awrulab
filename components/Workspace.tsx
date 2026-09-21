"use client"

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Plus, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { useDashboard, WorkspaceType } from './dashboard/dashboard-context'
import Image from 'next/image'
import { useWorkspaceStore } from '@/store/Workspace.store'


export const Workspace = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const { workspace, setWorkspace } = useDashboard();
    const { storeCurrentWorkspace, setStoreCurrentWorkspace } = useWorkspaceStore();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false)
            }
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        document.addEventListener('keydown', handleKeyDown)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    const workspaces: { id: WorkspaceType; name: string; subtitle: string; icon: React.ReactNode }[] = [
        {
            id: 'awrulab',
            name: 'awrulab',
            subtitle: 'Tech Agency & Labs',
            icon: <Logo type='icon' className='w-4 h-4' href={null} />,
        },
        {
            id: 'careeros',
            name: 'careeros',
            subtitle: 'AI Career Platform',
            icon: <div>
                <Image
                    src={'/careeros-logo.png'}
                    alt='awru-career-os-logo'
                    width={20}
                    height={20}
                    className='object-contain'
                />
            </div>,
        },
    ]
    const currentWorkspace = workspaces.find((w) => w.id === storeCurrentWorkspace) || workspaces[0]
    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-800/60 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-900 dark:text-white transition-all text-xs font-medium cursor-pointer"
            >
                <div className="size-5 rounded-md flex items-center justify-center pointer-events-none">
                    {currentWorkspace.icon}
                </div>
                <span className="font-semibold text-xs text-neutral-900 dark:text-white">
                    {currentWorkspace.name}
                </span>
                <ChevronDown
                    size={14}
                    className={cn(
                        "text-neutral-500 dark:text-neutral-400 transition-transform duration-200",
                        isDropdownOpen && "rotate-180"
                    )}
                />
            </button>

            {isDropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg p-1.5 z-50 animate-in fade-in-50 zoom-in-95 duration-100">
                    <div className="px-2.5 py-1.5 text-[8px]  font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
                        Workspace
                    </div>

                    <div className="space-y-1">
                        {workspaces.map((w) => {
                            const isSelected = w.id === storeCurrentWorkspace
                            return (
                                <button
                                    key={w.id}
                                    type="button"
                                    onClick={() => {
                                        setWorkspace(w.id)
                                        setStoreCurrentWorkspace(w.id)
                                        setIsDropdownOpen(false)
                                    }}
                                    className={cn(
                                        "w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors cursor-pointer",
                                        isSelected
                                            ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-medium"
                                            : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-white"
                                    )}
                                >
                                    <div className="flex items-center gap-2.5">
                                        <div className="size-4 rounded-md bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-neutral-800 dark:text-neutral-200 pointer-events-none">
                                            {w.icon}
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold leading-none text-neutral-900 dark:text-white">
                                                {w.name}
                                            </p>
                                            {/* <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-none">
                                                {w.subtitle}
                                            </p> */}
                                        </div>
                                    </div>
                                    {isSelected && (
                                        <Check size={14} className="text-neutral-900 dark:text-white" />
                                    )}
                                </button>
                            )
                        })}
                    </div>

                </div>
            )}
        </div>
    )
}
