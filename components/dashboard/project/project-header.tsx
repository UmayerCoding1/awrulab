'use client'

import React from 'react'
import { Plus } from 'lucide-react'
import { PrimaryButton } from '@/components/primary-button'

interface ProjectHeaderProps {
    onAddProject?: () => void
}

export const ProjectHeader = ({ onAddProject }: ProjectHeaderProps) => {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
            <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                    Projects
                </h1>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                    Manage your projects, track progress, and collaborate with your team.
                </p>
            </div>

            <PrimaryButton
                className="h-10 min-h-10 rounded-lg text-sm shrink-0"
                childBtnStyleClass="rounded-lg px-4"
                onClick={onAddProject}
            >
                <Plus className="size-4" />
                <span>Add Project</span>
            </PrimaryButton>
        </div>
    )
}
