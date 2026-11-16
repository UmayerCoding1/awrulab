'use client';
import { Lead } from '@/lib/lead-mock-data'
import { Link as LinkIcon, Heart, Mail, MoreHorizontal, Phone, Code } from 'lucide-react';
import Image from 'next/image';
import React from 'react'
import { formatBudget, getSourceBadge } from './lead-badge';
import Link from 'next/link';

export const LeadDetails = ({ lead }: { lead: Lead }) => {
    return (
        <div className="flex gap-2 h-full max-h-[calc(100vh-100px)]">

            <div className='w-80 border-r p-2'>
                <div className='w-full flex flex-col items-center justify-center gap-4 border-b pb-2'>
                    <div className='relative'>
                        <Image
                            src={lead?.avatar || "/placeholder.svg"}
                            alt="Profile"
                            width={100}
                            height={100}
                            className='rounded-full w-20 h-20'
                        />

                        <Heart className='absolute top-0 right-0 bg-blue-100 p-1 rounded-full cursor-pointer' />
                    </div>
                    <div className='flex flex-col items-center justify-center space-y-2'>
                        <h2 className='text-2xl font-semibold'>{lead?.name}</h2>

                        <div className='flex gap-2 items-center mt-1' >
                            <Link href={`mailto:${lead?.email}`} className='bg-blue-500 text-white  cursor-pointer w-10 h-10 flex items-center justify-center rounded-md'>
                                <Mail className='w-6 h-6' />
                            </Link>
                            <Link href={`tel:${lead?.phone}`} className='bg-green-500 text-white cursor-pointer  w-10 h-10 flex items-center justify-center rounded-md'>
                                <Phone className='w-6 h-6' />
                            </Link>
                            <div className='border border-neutral-300 cursor-pointer hover:bg-neutral-100 w-10 h-10 flex items-center justify-center rounded-md'>
                                <MoreHorizontal className='w-6 h-6' />
                            </div>
                        </div>
                        <p className='text-sm font-medium'><span className=' text-gray-500'>Last activity:</span> {lead.lastContactedAt ? new Date(lead.lastContactedAt).toLocaleDateString() : 'N/A'}</p>

                    </div>
                </div>

                <div className='flex mt-1'>
                    <div className='text-center border border-neutral-200 pb-2 flex-1 flex items-center justify-center flex-col gap-2'>
                       <p className='text-[10px] font-semibold'>{formatBudget(lead.budget, lead.currency)}</p>
                        <p className='text-xs text-gray-500'>$Budget</p>
                    </div>
                    <div className='text-center border border-neutral-200 pb-2 flex-1 flex items-center justify-center flex-col gap-2'>
                        <p className='text-[10px] font-semibold'>{lead.service}</p>
                        <p className='text-xs text-gray-500 flex items-center gap-1'><Code className='w-3 h-3' /> Service</p>
                    </div>
                    <div className='text-center border border-neutral-200 pb-2 flex-1 flex items-center justify-center flex-col gap-2'>
                            {getSourceBadge(lead.source)}
                        <p className='text-xs text-gray-500 flex items-center gap-1'><LinkIcon className='w-3 h-3' /> Source</p>
                    </div>
                </div>
            </div>

            <div className='flex-1 '>
                details
            </div>

        </div>
    )
}
