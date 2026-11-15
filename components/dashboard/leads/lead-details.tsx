'use client';
import { Lead } from '@/lib/lead-mock-data'
import { Building, Building2, Heart } from 'lucide-react';
import Image from 'next/image';
import React from 'react'

export const LeadDetails = ({ lead }: { lead: Lead }) => {
    return (
        <div className="flex gap-2 h-full max-h-[calc(100vh-100px)]">

            <div className='w-80 border-r p-2'>
                <div className='w-full flex flex-col items-center justify-center gap-4'>
                    <div className='relative'>
                        <Image
                        src={lead?.avatar || "/placeholder.svg"}
                        alt="Profile"
                        width={100}
                        height={100}
                        className='rounded-full'
                    />

                    <Heart className='absolute top-0 right-0 bg-blue-100 p-1 rounded-full cursor-pointer'/>
                    </div>
                    <div className='flex flex-col items-center justify-center '>
                        <h2 className='text-2xl font-semibold'>{lead?.name}</h2>
                        <p className='text-sm text-gray-500'>{lead?.email}</p>
                        <p className='flex items-center gap-2 text-lg font-semibold bg-neutral-200 px-2 py-1 rounded-full'>
                            <Building2 strokeWidth={1.2} size={15}/>
                            {lead?.company}
                        </p>
                        
                    </div>
                </div>
            </div>

            <div className='flex-1 '>
                details
            </div>

        </div>
    )
}
