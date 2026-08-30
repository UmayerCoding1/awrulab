import { ArrowRight, Bot, Workflow } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { TextShack } from '../text-shack'

export const AiAgentServiceCard = () => {
    const services = [
        {
            title: "AI Chatbots",
            Icon: Bot
        },
        {
            title: "Workflow Automation",
            Icon: Workflow
        },
    ]
    return (
        <div className='rounded-2xl  h-full  font-body'>
            <div className='relative h-72 rounded-2xl'>
                <video src="/assets/ai-agent-video.mp4" className='w-full h-full object-cover rounded-t-2xl' autoPlay loop muted />
            </div>

            {/* service details  */}
            <Link href={'/service/ai-agent'} className='w-full h-[43%] absolute   bottom-0 right-0 left-0 rounded-b-2xl  bg-white dark:bg-neutral-900    shadow-[0_-4px_22px_rgba(0,0,0,0.08)] px-4 py-2 space-y-3 border'>
                <div>
                    <h3 className='text-[16px] font-semibold tracking-tight'>AI Agent</h3>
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

            </Link>
        </div>
    )
}