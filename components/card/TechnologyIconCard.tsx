'use client';
import React from 'react'
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type TechnologyIconProps = {
    icon: string,
    name: string,
    className?: string;
}

export const TechnologyIconCard = ({ icon, className, name }: TechnologyIconProps) => {
    console.log(icon)
    return (
        <motion.div
            className={cn(' flex flex-col items-center justify-center mx-4 border border-neutral-300 dark:border-neutral-700 px-4 py-2 rounded-lg w-fit h-20', className)}
        >

            <Image src={icon} alt={name} width={200} height={200} className='w-10 h-10 object-contain' />
            <p className='text-sm font-medium'>{name}</p>
        </motion.div>
    )
}
