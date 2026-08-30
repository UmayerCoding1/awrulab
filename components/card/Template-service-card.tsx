'use client'
import Image from 'next/image';
import React from 'react'
import { motion } from 'motion/react';
import { ArrowRight, Layers3, ShoppingCart } from 'lucide-react';
import { TextShack } from '../text-shack';
export const TemplateServiceCard = () => {
    const templateImage = [
        '/assets/templates/tem2.avif',
        '/assets/templates/tem3.avif',
        '/assets/templates/tem33.avif',
        '/assets/templates/tem4.avif',
        '/assets/templates/tem5.avif',
        '/assets/templates/tem6.avif',
        '/assets/templates/tem1.webp',
    ]

    const services = [
        {
            title: "SaaS Templates",
            Icon: Layers3
        },
        {
            title: "E-Commerce Templates",
            Icon: ShoppingCart
        },
    ]
    return (
        <div className='font-body px-4  ' >
            <div className='w-full h-76 relative'>
                {templateImage.map((image, index) => (
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.7,
                            y: 0
                        }}
                        animate={{
                            opacity: 1,
                            scale: 0.7 + index * 0.05,
                            y: index * 11
                        }}
                        transition={{
                            delay: index * 0.1,
                            duration: 0.5
                        }}
                        className='absolute'>
                        <Image
                            key={index}
                            src={image}
                            alt={`template-${index}`}
                            width={500}
                            height={500}
                            className='w-full  object-cover  '
                        />
                    </motion.div>
                ))}
            </div>


            <div className='w-full h-[43%] absolute   bottom-0 right-0 left-0 rounded-b-2xl  bg-white  dark:bg-neutral-900    shadow-[0_-4px_22px_rgba(0,0,0,0.08)] px-4 py-2 space-y-3'>
                <div>
                    <h3 className='text-[16px] font-semibold tracking-tight'>Template Store</h3>
                    <p className='text-base font-medium text-neutral-500 tracking-tight leading-relaxed'>Automate repetitive tasks, analyze data, and enhance productivity with custom AI solutions....</p>
                </div>

                <div className="space-y-1">
                    {services.slice(0, 9).map((item, idx) => {
                        const Icon = item.Icon;
                        return <div key={idx} className="flex items-start gap-3">
                            <Icon className="w-4 h-4 " />
                            <span className="text-sm md:text-base text-neutral-700 dark:text-neutral-300">{item.title}</span>
                        </div>
                    })}
                </div>

                <button className="flex items-center gap-2  font-medium  transition-colors text-sm md:text-base cursor-pointer">
                    Read More <ArrowRight size={16} />
                </button>
            </div>
        </div>
    )
}