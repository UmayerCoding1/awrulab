'use client';

import React from 'react';
import * as LucideIcons from "lucide-react";
import { HelpCircle, Loader2, MoreHorizontal, Eye, Pencil, Trash2, type LucideIcon } from "lucide-react";
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import useService from '@/hooks/useService';

interface DynamicIconProps {
    name: string;
    size?: number;
}

interface Service {
    id: string;
    name: string;
    description: string;
    category: {
        id: string;
        name: string;
        createdAt: string;
        updatedAt: string;
    };
    icon: string;
    price: string;
    status: string;
    isActive: boolean;
    order: number;
    createdAt: string;
    updatedAt: string;
}

interface Column {
    label: string;
    align?: 'left' | 'center' | 'right';
    className?: string;
}

const TableColumns: Column[] = [
    { label: "No", align: "center", className: "w-14" },
    { label: "Service", align: "left" },
    { label: "Category", align: "left" },
    { label: "Price", align: "left" },
    { label: "Status", align: "center" },
    { label: "Featured", align: "center" },
    { label: "Order", align: "center", className: "w-20" },
    { label: "Actions", align: "right", className: "w-20" }
];

const DynamicIcon = ({ name, size = 28 }: DynamicIconProps) => {
    const Icon = (LucideIcons as unknown as Record<string, LucideIcon>)[name];

    if (!Icon) {
        return (
            <div className='shrink-0 flex items-center justify-center border border-neutral-200 dark:border-neutral-800 rounded-lg bg-neutral-100 dark:bg-neutral-800' style={{ width: size, height: size }}>
                <HelpCircle size={14} className="text-neutral-500" />
            </div>
        );
    }

    return (
        <div className='shrink-0 flex items-center justify-center border border-neutral-200 dark:border-neutral-800 rounded-lg bg-neutral-100 dark:bg-neutral-800' style={{ width: size, height: size }}>
            <Icon size={14} />
        </div>
    );
};

const ServiceCategory = ({ category }: { category?: string }) => {
    if (!category) return null;

    if (category === 'AI agent') {
        return (
            <div className='bg-violet-100 text-violet-800 px-3 py-1 rounded-full text-[10px] font-medium inline-flex items-center gap-1 whitespace-nowrap'>
                <LucideIcons.Bot size={13} />
                <p>AI agent</p>
            </div>
        );
    }

    if (category === 'Automation') {
        return (
            <div className='bg-green-100 text-green-800 px-3 py-1 rounded-full text-[10px] font-medium inline-flex items-center gap-1 whitespace-nowrap'>
                <LucideIcons.Workflow size={13} />
                <p>Automation</p>
            </div>
        );
    }

    if (category === 'Template') {
        return (
            <div className='bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-[10px] font-medium inline-flex items-center gap-1 whitespace-nowrap'>
                <LucideIcons.Layers size={13} />
                <p>Template</p>
            </div>
        );
    }

    if (category === 'Web Development') {
        return (
            <div className='bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-[10px] font-medium inline-flex items-center gap-1 whitespace-nowrap'>
                <LucideIcons.Code size={13} />
                <p>Web Development</p>
            </div>
        );
    }

    return (
        <div className='bg-neutral-100 text-neutral-800 px-3 py-1 rounded-full text-[10px] font-medium inline-flex items-center gap-1 whitespace-nowrap'>
            <LucideIcons.Layers size={13} />
            <p>{category}</p>
        </div>
    );
};

export const ServiceTable = () => {
    const { ServicesData, isLoading } = useService();

    if (isLoading) {
        return (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-12 flex flex-col items-center justify-center text-neutral-500 shadow-xs">
                <Loader2 className="size-6 animate-spin" />
                <p className="mt-2 text-xs">Loading services...</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-neutral-50 dark:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 font-semibold uppercase text-[10px] tracking-wider">
                        <tr>
                            {TableColumns.map((col) => (
                                <th
                                    key={col.label}
                                    className={cn(
                                        'px-4 py-3 whitespace-nowrap',
                                        col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left',
                                        col.className
                                    )}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-neutral-700 dark:text-neutral-300">
                        {Array.isArray(ServicesData) && ServicesData.length > 0 ? (
                            ServicesData.map((service: Service, inx: number) => (
                                <tr key={service.id || inx} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-950/30 transition-colors">
                                    <td className="px-4 py-3 text-center font-semibold text-xs text-neutral-500 whitespace-nowrap">
                                        {inx + 1}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <DynamicIcon name={service.icon} />
                                            <div className="min-w-0">
                                                <p className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm">{service.name}</p>
                                                <p className="text-gray-500 dark:text-neutral-400 text-xs truncate max-w-xs">{service.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <ServiceCategory category={service.category?.name} />
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="text-sm text-neutral-500">
                                            {service.price === 'custom' ? (
                                                <span className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">{service.price}</span>
                                            ) : (
                                                <span>
                                                    Starting at <br />
                                                    <span className="font-semibold text-base text-neutral-900 dark:text-neutral-100">${service.price}</span>
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-center whitespace-nowrap">
                                        <div className={cn(
                                            'inline-flex items-center justify-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-medium',
                                            service.status === 'active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'
                                        )}>
                                            <span className={cn(
                                                'w-1.5 h-1.5 rounded-full',
                                                service.status === 'active' ? 'bg-green-500' : 'bg-red-500'
                                            )} />
                                            <p className="text-xs font-medium capitalize">{service.status}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-center whitespace-nowrap">
                                        <div className="flex items-center justify-center">
                                            <Switch
                                                id={`service-active-${service.id || inx}`}
                                                checked={service.isActive}
                                                onCheckedChange={() => {}}
                                            />
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">
                                        {service.order}
                                    </td>
                                    <td className="px-4 py-3 text-right whitespace-nowrap">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Open actions</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-40">
                                                <DropdownMenuItem>
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Pencil className="mr-2 h-4 w-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-600 dark:text-red-400">
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={TableColumns.length} className="py-8 text-center text-xs text-neutral-500">
                                    No services found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
