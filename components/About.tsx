'use client'

import React from 'react'
import Image from 'next/image'
import { motion, type Variants } from 'motion/react'
import { cn } from '@/lib/utils'
import { PrimaryButton } from './primary-button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { WebDevelopmentServicecard } from './card/web-development-service-card'
import { AiAgentServiceCard } from './card/ai-agent-service-card'
import { TemplateServiceCard } from './card/Template-service-card'
import { AutomationServiceCard } from './card/automation-service-card'



const About = () => {
    const router = useRouter();
    return (
        <section id='about' className='max-w-7xl mx-auto px- py-32 space-y-20 relative'>


            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">

                <div className="lg:col-span-4 row-span-2 h-[600px] bg-[#F3F4F6] dark:bg-neutral-900 rounded-2xl  relative" >
                    <WebDevelopmentServicecard />
                </div>

                <div className="lg:col-span-4 min-h-[340px] bg-neutral-100 relative rounded-2xl  " >

                    <AiAgentServiceCard />
                </div>
                <div className="lg:col-span-4 min-h-[340px] bg-neutral-100 relative rounded-2xl " >
                    <TemplateServiceCard />
                </div>

                <div className="  lg:col-span-8  min-h-[250px] h-[250px] bg-neutral-100 relative rounded-2xl " >
                    <AutomationServiceCard />
                </div>


            </div>



        </section >
    )
}

export default About