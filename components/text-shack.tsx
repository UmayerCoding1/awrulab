'use client'

import { cn } from '@/lib/utils'
import { motion } from 'motion/react'
import React from 'react'

export const TextShack = ({
    children,
    className,
    animated = true
}: {
    children: React.ReactNode
    className?: string
    animated?: boolean
}) => {
    return (
        <motion.span
            animate={{
                x: animated ? [-2, 2, -2, 2, -2, 0] : 0,
            }}
            transition={{
                duration: 0.4,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeInOut",
            }}
            className={cn(
                'inline-block bg-primary dark:bg-primary/40 rounded-[2px] px-0.5 py-0.5 text-xl text-white dark:text-primary',
                className
            )}
        >
            {children}
        </motion.span>
    )
}