'use client';

import React, { useState } from 'react';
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
import useService, { useServiceAnalytics } from '@/hooks/useService';
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DynamicIconProps, Service, TableColumns } from './type';
import axiosInstance, { ApiResponse } from '@/lib/axios';

interface ServiceTableProps {
   openDeleteServiceModal: (value: {service: Service, action: boolean}) => void;
}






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



export const ServiceTable = ({ openDeleteServiceModal }: ServiceTableProps) => {
    const { ServicesData, isLoading, refetch } = useService();
    const { refetch: refetchServiceAnalytics } = useServiceAnalytics();
    const [isServiceActivityUpdating, setIsServiceActivityUpdating] = useState(false);
    

    const handleServiceActivity = async(service: Service) => {
        try {
            setIsServiceActivityUpdating(true);
            const res :ApiResponse =await axiosInstance.patch(`/service/${service.id}/active`, {id: service.id, isActive: !service.isActive});
            if (res.success) {
                console.log('Service activity updated successfully');
                refetch();
                refetchServiceAnalytics();
                setIsServiceActivityUpdating(false);
            }
        } catch (error) {
            console.error('Error updating service activity:', error);
            setIsServiceActivityUpdating(false);
        }
    };

    if (isLoading) {
        return (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-12 flex flex-col items-center justify-center text-neutral-500 shadow-xs h-full max-h-[calc(100vh-20rem)]">
                <Loader2 className="size-6 animate-spin" />
                <p className="mt-2 text-xs">Loading services...</p>
            </div>
        );
    }

    return (
        <div className='h-full max-h-[calc(100vh-25rem)] overflow-scroll scrollbar-hide'>
            <Table>
                <TableHeader className="bg-neutral-200/80 dark:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 font-semibold uppercase text-[10px] tracking-wider">
                    <TableRow>
                        {TableColumns.map((column) => (
                            <TableHead key={column.label} className={column.className}>
                                {column.label} { column.label === 'Service' && <span className="text-xs text-neutral-400">( {ServicesData?.length})</span>}
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ServicesData?.map((service : Service, inx: number) => (
                        <TableRow key={service.id}>
                            <TableCell className="font-medium">{inx + 1}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                            <DynamicIcon name={service.icon} />
                                            <div className="min-w-0">
                                                <p className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm">{service.name}</p>
                                                <p className="text-gray-500 dark:text-neutral-400 text-xs truncate max-w-xs">{service.description}</p>
                                            </div>
                                        </div>
                            </TableCell>
                            <TableCell>
                                <ServiceCategory category={service.category?.name} />
                            </TableCell>
                            <TableCell>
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
                            </TableCell>
                            <TableCell>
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
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center justify-center">
                                    {/* {isServiceActivityUpdating ? (
                                        <Loader2 className="size-4 animate-spin" />
                                    ) : ( */}
                                        <Switch
                                            id={`service-active-${service.id || inx}`}
                                            checked={service.isActive}
                                            onCheckedChange={() => handleServiceActivity(service)}
                                        />
                                    {/* )} */}
                                        </div>
                            </TableCell>
                            <TableCell>{service.order}</TableCell>
                            <TableCell>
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
                                                <DropdownMenuItem onClick={() => openDeleteServiceModal({service: service, action: true})} className="text-red-600 dark:text-red-400">
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                  
                </TableBody>
               
            </Table>
        </div>
    );
};
