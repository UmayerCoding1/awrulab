'use client';
import React, { useState } from 'react';
import { motion } from 'motion/react';
interface ProjectType {
    id?: number;
    title: string;
    description: string;
    preview: string;
    technology: string[];
    link?: string
}

export const Project = () => {
    const [selectedHoverProject, setSelectedHoverProject] = useState<number | null>(null);
    const projectData: ProjectType[] = [
        {
            id: 1,
            title: 'ProductFlow Product Management Dashboard',
            description: 'A clean and modern SaaS dashboard for managing products, tracking sales performance, and monitoring inventory through an intuitive, data-driven interface.',
            preview: '/assets/project/usorflow.png',
            technology: ['Next.js', "Motion", "shadcn/ui", 'TypeScript', 'Tailwind CSS']
        },
        {
            title: 'Aether One Audio Reimagined',
            description: "A futuristic product showcase landing page featuring immersive visuals, smooth interactions, and a premium user experience designed to highlight next-generation wireless audio technology.",
            preview: '/assets/project/tem33.avif',
            technology: ['Next.js', 'TypeScript', 'Motion', 'Three.js', 'Tailwind CSS']
        },
        {
            title: "Agency portfolio upgrade",
            description: "A premium portfolio layout that feels editorial while still being easy to scan for leads.",
            preview: '/assets/project/project-3.webp',
            technology: ['Brand Refresh', 'Web Design']
        },
        {
            title: "Funding launch page",
            description: "A narrative-led launch page built to support credibility, conversions, and investor attention.",
            preview: '/assets/project/project-4.webp',
            technology: ['Figma Design', 'Next.js Development']
        },
        {
            title: "Conversion page redesign",
            description: "A cleaner layout that guides the user from awareness to action with fewer distractions.",
            preview: '/assets/project/project-5.webp',
            technology: ['UX Strategy', 'UI Design']
        },
        {
            title: 'AgentFlow AI Automation Platform',
            description: 'A modern landing page for an AI automation platform that helps teams streamline workflows, manage approvals, and track performance through a clean and intuitive interface.',
            preview: '/assets/project/ai-infrastructure-company.png',
            technology: ['LangChain', 'CrewAI', 'OpenAI', 'Gemini', 'Next.js', 'TypeScript']
        }
    ]
    return (
        <div className='w-full relative bg-neutral-50 dark:bg-zinc-950 min-h-[1580px] '>

            <h1 className='text-[200px] pl-10 font-bold tracking-tight text-neutral-200 dark:text-neutral-600 select-none'>Projects</h1>



            <section className="w-full absolute top-32 md:top-60 left-0 px-4 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[24rem] md:auto-rows-[36rem]">
                    {projectData.map((project, index) => {

                        const gridClass = {
                            0: "col-span-8",
                            1: "col-span-4",
                            2: "col-span-6",
                            3: "col-span-6",
                            4: "col-span-4",
                            5: "col-span-8",
                        }[index];
                        return <article
                            key={project.title}
                            onMouseEnter={() => setSelectedHoverProject(index)}
                            onMouseLeave={() => setSelectedHoverProject(null)}
                            className={`${gridClass} group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 cursor-pointer`}
                        >
                            <img
                                src={project.preview}
                                alt={project.title}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700"
                            />

                            {selectedHoverProject === index ?
                                <motion.div
                                    initial={{ opacity: 0, y: 0 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className='absolute inset-0 bg-black/40 backdrop-blur-md px-4 py-4 text-white flex flex-col justify-between'>
                                    <motion.div initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -50 }}
                                        transition={{ duration: 0.3, delay: 0.1 }} className=' flex flex-col gap-2'>
                                        <h2 className=' text-2xl font-semibold'>{project.title}</h2>
                                        <p className='text-base max-w-4xl'>{project.description}</p>
                                    </motion.div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -50 }}
                                        transition={{ duration: 0.3, delay: 0.1 }}
                                        className=' flex flex-col items-end gap-'>
                                        <div className="font-semibold flex flex-wrap gap-2">
                                            {project.technology.map((tech, index) => (
                                                <span key={index} className="tracking-tight text-base">
                                                    {tech}
                                                    {index !== project.technology.length - 1 && ","}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                </motion.div>
                                : null}



                        </article>
                    })}
                </div>
            </section>
        </div>
    )
}
