
'use client';
import React from 'react'
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';


interface VerticalMarqueeProps {
    children: React.ReactNode;
    speed?: number;
    direction?: "up" | "down";
    pauseOnHover?: boolean;
    className?: string;
}


export const VerticalMarquee = ({ children, speed, direction, pauseOnHover, className }: VerticalMarqueeProps) => {
    const items = React.Children.toArray(children);
    const duplicatedItems = [...items, ...items];

    return (
        <div className={cn('`relative h-full overflow-hidden w-full flex-1', className)}>
            <motion.div className="flex flex-col  w-full"
                animate={{
                    y: direction === 'up' ? ["0%", "-50%"] : ["-50%", "0%"],
                }}
                transition={{
                    duration: speed || 0.5,
                    ease: "linear",
                    repeat: Infinity,

                }}
            >

                {duplicatedItems.map((item, index) => (
                    <React.Fragment key={index} >
                        <div className=" border-b border-white/20 py-2  px-4  w-full">
                            {item}
                        </div>
                    </React.Fragment>
                ))}



            </motion.div>
        </div>
    )
}
