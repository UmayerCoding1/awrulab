import React from 'react';
import { PrimaryButton } from './primary-button';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/mock-data';
import { ServiceCard } from './card/service-card';
import { WebDevelopmentServicecard } from './card/web-development-service-card';
import { AiAgentServiceCard } from './card/ai-agent-service-card';
import { TemplateServiceCard } from './card/Template-service-card';
import { AutomationServiceCard } from './card/automation-service-card';
import { TextShack } from './text-shack';


export const Service = () => {
    return (
        <div className="w-full border-b shadow-[0_-4px_12px_rgba(0,0,0,0.08)] relative  dark:shadow-none dark:bg-neutral-900">
            <div className="hidden md:block">
                <div
                    className="block h-full absolute top-0 left-0 w-full border-r border-l
        border-[rgba(0,0,0,0.02)]
        dark:border-[rgba(255,255,255,0.03)]
        bg-[repeating-linear-gradient(-45deg,transparent,transparent_4px,rgba(0,0,0,0.03)_4px,rgba(0,0,0,0.005)_5px)]
        dark:bg-[repeating-linear-gradient(-45deg,transparent,transparent_4px,rgba(255,255,255,0.04)_4px,rgba(255,255,255,0.005)_5px)]"
                />
            </div>

            <div className="hidden md:block">
                <div
                    className="block h-full absolute top-0 left-0 w-full border-r border-l
        border-[rgba(0,0,0,0.02)]
        dark:border-[rgba(255,255,255,0.03)]
        bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(0,0,0,0.03)_4px,rgba(0,0,0,0.03)_5px)]
        dark:bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.04)_4px,rgba(255,255,255,0.03)_5px)]"
                />
            </div>
            <div className=' space-y-2 px-10 py-10'>
                <div className='flex items-center flex-col gap-3'>
                    {/* <p className='text-sm font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 w-fit px-4  py-1 rounded-full border border-neutral-300 dark:border-neutral-700'>What We Do</p> */}

                    <div className="flex flex-col gap-2">
                        <h2 className='text-3xl font-semibold tracking-tight  '>We take care of things <TextShack className='text-3xl font-semibold tracking-tight ' animated={false}>from start to finish</TextShack></h2>

                    </div>
                </div>

                <section id='about' className='max-w-7xl mx-auto py-4 space-y-20 relative'>


                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">

                        <div className="lg:col-span-4 row-span-2 h-[600px] bg-[#F3F4F6] dark:bg-neutral-900 rounded-2xl border  relative" >
                            <WebDevelopmentServicecard />
                        </div>

                        <div className="lg:col-span-4 min-h-[340px] bg-neutral-100 dark:bg-neutral-900 relative  border rounded-2xl  " >

                            <AiAgentServiceCard />
                        </div>
                        <div className="lg:col-span-4 min-h-[340px] bg-neutral-100 dark:bg-neutral-900 border relative rounded-2xl " >
                            <TemplateServiceCard />
                        </div>

                        <div className="  lg:col-span-8  min-h-[250px] h-[250px] bg-neutral-100 dark:bg-neutral-900 relative border rounded-2xl " >
                            <AutomationServiceCard />
                        </div>


                    </div>



                </section >
                {/* 
                <PrimaryButton className=''>
                    Start a Project <ArrowRight size={13} />
                </PrimaryButton> */}
            </div>
            {/* <div className='flex-1 flex flex-col md:flex-row gap-4 '>
                    {services.map((item) => (
                        <ServiceCard key={item.title} service={item} />
                    ))}
                </div> */}

        </div >
    )
}
