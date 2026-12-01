'use client';
import React, { useState } from 'react';
import { CodeXml, Columns3, Folder, Globe, LucideIcon } from 'lucide-react'
import { FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const navItems: { label: string, icon: LucideIcon }[] = [
    {
        label: "Summary",
        icon: Globe
    },
    {
        label: "Board",
        icon: Columns3
    },
    {
        label: "Docs",
        icon: FileText
    },
    {
        label: "API",
        icon: CodeXml
    },
    {
        label: "Attachments",
        icon: Folder
    }
];


interface ProjectDetailsNavProps {
    activeTab: 'summary' | 'board' | 'docs' | 'attachments' | 'api';
    setActiveTab: (tab: 'summary' | 'board' | 'docs' | 'attachments' | 'api') => void;
}

const ProjectDetailsNav = ({ activeTab, setActiveTab }: ProjectDetailsNavProps) => {

    return (
        <div className="flex gap-8 border-b px-">
            {navItems.map((item) => {
                const value = item.label.toLowerCase() as 'summary' | 'board' | 'docs' | 'attachments' | 'api'
                const isActive = activeTab === value

                return (
                    <div
                        key={value}
                        className={cn(
                            'relative flex items-center gap-2 px-2 cursor-pointer transition-colors duration-300',
                            isActive ? 'text-primary cursor-default' : 'text-neutral-500'
                        )}
                        onClick={() => setActiveTab(value)}
                        onDoubleClick={() => console.log('double click')}
                    >
                        <item.icon size={12} className="mb-0.5" />
                        <span className="text-[10px] font-medium">{item.label}</span>

                        {isActive && (
                            <motion.span
                                layoutId="nav-underline"
                                className="absolute inset-x-0 bottom-0 h-px bg-blue-500"
                                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                            />
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default ProjectDetailsNav