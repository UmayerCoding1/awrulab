'use client'
import Image from 'next/image';
import React from 'react'
import { ArrowRight, Cog, GitBranch, LucideIcon, PlugZap, Workflow } from 'lucide-react';
import { TextShack } from '../text-shack';
interface ServiceType {
    title: string;
    Icon: LucideIcon
}
export const AutomationServiceCard = () => {
    const services: ServiceType[] = [
        {
            title: "Process Automation",
            Icon: Cog
        },
        {
            title: "Third-Party Integrations",
            Icon: PlugZap
        },
        {
            title: "Workflow Optimization",
            Icon: Workflow
        },
        {
            title: "Data Sync & Pipelines",
            Icon: GitBranch
        },
    ]
    return (
        <div className='w-full h-full  px-2 py-2 flex gap-4'>
            <div className='w-1/2 h-full bg-red-50 relative rounded-2xl'>
                <Image
                    src={'/assets/automation.jpg'}
                    alt='automation'
                    fill
                    className='object-cover rounded-2xl'
                />
            </div>


            <div className='flex-1'>
                <div className='flex-1'>
                    <h3 className='text-[16px] font-semibold tracking-tight '>Automation & Integration</h3>
                    <p className='text-base font-medium text-neutral-500 tracking-tight leading-relaxed'>We build fast, responsive, secure, and scalable websites and web applications tailored to your business goals, delivering seamless user experiences across every device.</p>
                </div>

                <div className='space-y-2'>
                    {services.slice(0, 9).map((item, idx) => {
                        const Icon = item.Icon;

                        return (
                            <div key={idx} className="flex items-center gap-3">
                                <Icon className="w-4 h-4 " />
                                <span className="text-sm md:text-base text-neutral-700 dark:text-neutral-300">{item.title}</span>
                            </div>
                        );
                    })}
                </div>

                <button className="flex items-center gap-2  font-medium  transition-colors text-sm md:text-base">
                    Read More <ArrowRight size={16} />
                </button>
            </div>


        </div>
    )
}
