'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { TechnologyIconMarque } from './TechnologyIconMarque';
import { technologies, TechnologyIcon } from '@/lib/technologies';

interface ServiceCategory {
    number: string;
    title: string;
    subtitle: string;
    technologies: string[];
    produces: string[];
}

const cardData: ServiceCategory[] = [
    {
        number: "01",
        title: "Web Experiences",
        subtitle: "Fast, scalable, and engaging digital experiences designed around your business.",
        technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
        produces: [
            "Business Websites",
            "SaaS Platforms",
            "Web Applications",
            "E-commerce Platforms",
            "Custom Dashboards"
        ]
    },
    {
        number: "02",
        title: "AI Intelligence",
        subtitle: "Intelligent systems that understand context, make decisions, and work alongside your business.",
        technologies: ["OpenAI", "Gemini", "Claude", "LangGraph", "Python"],
        produces: [
            "AI Agents",
            "AI Assistants",
            "RAG Systems",
            "AI Chatbots",
            "Intelligent AI Workflows"
        ]
    },
    {
        number: "03",
        title: "Smart Automation",
        subtitle: "Connected workflows that reduce repetitive work and make your business processes smarter.",
        technologies: ["n8n", "Node.js", "Python", "Redis", "BullMQ"],
        produces: [
            "Workflow Automation",
            "API Integrations",
            "Lead Automation",
            "Business Process Automation",
            "Notification Systems"
        ]
    }
];

const findTechnology = (name: string): TechnologyIcon | undefined => {
    const normalized = name.toLowerCase().replace(/[\s\.\-_]/g, '');
    return technologies.find(t => t.name.toLowerCase().replace(/[\s\.\-_]/g, '') === normalized);
};

export const WhatsInside = () => {
    return (
        <section className='w-full min-h-screen bg-black dark:bg-neutral-900 py-20 lg:py-28 text-white relative overflow-hidden flex flex-col justify-center'>
            {/* Background Marquee */}
            <div className='absolute top-90  left-0  w-full z-0 opacity-15 pointer-events-none flex flex-col gap-6 justify-center overflow-hidden'>
                <TechnologyIconMarque speed={3} />
                <TechnologyIconMarque speed={3} />
                <TechnologyIconMarque speed={3} />
            </div>

            {/* Main Content */}
            <div className='relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16'>
                <div className='flex items-center flex-col justify-center w-full gap-5 text-center'>
                    <div className='border border-primary/40 bg-primary/10 px-4 py-1.5 text-primary font-medium rounded-full text-sm tracking-wide shadow-[0_0_20px_rgba(38,103,255,0.2)]'>
                        What&apos;s inside
                    </div>

                    <div className='flex flex-col items-center gap-3 max-w-3xl'>
                        <h2 className='text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white'>
                            Built With Technology. Driven by Ideas.
                        </h2>

                        <p className='text-sm sm:text-base text-neutral-300 font-medium leading-relaxed max-w-2xl'>
                            From high-performance websites to intelligent AI systems and automated workflows,
                            we combine the right technology to turn ideas into real-world products.
                        </p>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch w-full'>
                    {cardData.map((card) => (
                        <motion.div
                            key={card.number}

                            className='relative flex flex-col justify-between rounded-2xl p-6 lg:p-7 bg-white/3 border border-white/10 backdrop-blur-xl  shadow-[0_0_50px_-10px_rgba(38,103,255,0.45)] hover:border-primary/50 transition-all duration-300'
                        >
                            <div className='space-y-6'>
                                <div className='space-y-3'>
                                    <span className='inline-block font-mono text-xs tracking-widest text-primary font-semibold px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20'>
                                        {card.number}
                                    </span>
                                    <h3 className='text-2xl font-semibold tracking-tight text-white'>
                                        {card.title}
                                    </h3>
                                    <p className='text-sm text-neutral-300 leading-relaxed min-h-[42px]'>
                                        {card.subtitle}
                                    </p>
                                </div>

                                <div className='w-full h-px bg-white/10' />

                                <div className='space-y-3'>
                                    <div className='text-[11px] font-semibold tracking-wider text-neutral-400 uppercase flex items-center gap-2'>
                                        <span className='w-1.5 h-1.5 rounded-full bg-primary' />
                                        CORE TECHNOLOGIES
                                    </div>
                                    <div className='flex flex-wrap gap-2'>
                                        {card.technologies.map((techName) => {
                                            const techData = findTechnology(techName);
                                            const iconSrc = techData?.icon.dark || techData?.icon.light;

                                            return (
                                                <div
                                                    key={techName}
                                                    className='flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-primary/40 hover:bg-white/[0.08] transition-colors group/tech'
                                                >
                                                    {iconSrc && (
                                                        <Image
                                                            src={iconSrc}
                                                            alt={techName}
                                                            width={16}
                                                            height={16}
                                                            className='w-4 h-4 object-contain shrink-0'
                                                            unoptimized
                                                        />
                                                    )}
                                                    <span className='text-xs font-medium text-neutral-200 group-hover/tech:text-white transition-colors'>
                                                        {techName}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className='space-y-3'>
                                    <div className='text-[11px] font-semibold tracking-wider text-neutral-400 uppercase flex items-center gap-2'>
                                        <span className='w-1.5 h-1.5 rounded-full bg-primary' />
                                        PRODUCES
                                    </div>
                                    <ul className='space-y-2.5'>
                                        {card.produces.map((produceItem) => (
                                            <li
                                                key={produceItem}
                                                className='flex items-center gap-2.5 text-sm text-neutral-300 group/item'
                                            >
                                                <ArrowUpRight className='w-3.5 h-3.5 text-primary shrink-0 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5' />
                                                <span className='group-hover/item:text-white transition-colors'>
                                                    {produceItem}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};