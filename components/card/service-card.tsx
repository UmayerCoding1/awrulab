import React from 'react'
import type { ServiceType } from '@/lib/mock-data';
import { ArrowRight } from 'lucide-react';

export const ServiceCard = ({ service }: { service: ServiceType }) => {
    return (
        <div className="w-full lg:h-[60vh] p-6 md:p-8 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 
        hover:border-accent dark:hover:border-accent/30 transition-colors hover:shadow-md dark:hover:shadow-[0_0_20px_rgba(16,185,129,0.08)] flex flex-col justify-between border rounded-lg cursor-pointer group">
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-lg bg-accent/5 dark:bg-accent/10 group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="w-6 h-6 " />
                    </div>
                    <ArrowRight size={20} className="text-neutral-400 group-hover:translate-x-1 transition-transform duration-300" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold mb-3 text-neutral-900 dark:text-white transition-colors">
                    {service.title}
                </h3>

                <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed">
                    {service.description}
                </p>
            </div>

            <div>
                <div className="space-y-2 mb-6">
                    {service.services.slice(0, 4).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3.33333 8L6.66667 11.3333L12.6667 5.33333" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-sm md:text-base text-neutral-700 dark:text-neutral-300">{item}</span>
                        </div>
                    ))}
                </div>

                <button className="flex items-center gap-2  font-medium  transition-colors text-sm md:text-base">
                    Read More <ArrowRight size={16} />
                </button>
            </div>
        </div>
    )
}
