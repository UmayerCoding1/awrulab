
'use client';
import React from 'react'
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AppWindow, ArrowRight, BriefcaseBusiness, Building2, CalendarCheck, Code2, Globe, LayoutDashboard, LucideIcon, PanelsTopLeft, Plug, Send, ShoppingCart, Wrench } from 'lucide-react';
import { TextShack } from '../text-shack';

interface ServiceType {
    title: string;
    Icon: LucideIcon
}

export const WebDevelopmentServicecard = () => {

    const router = useRouter();

    const services: ServiceType[] = [
        {
            title: "Custom Websites",
            Icon: Globe
        },
        {
            title: "E-Commerce Stores",
            Icon: ShoppingCart
        },
        {
            title: "Web Applications",
            Icon: AppWindow
        },
        {
            title: "API Development",
            Icon: Code2
        },
        {
            title: "Landing Pages",
            Icon: Send
        },
        {
            title: "Business Websites",
            Icon: Building2
        },
        {
            title: "Portfolio Websites",
            Icon: BriefcaseBusiness
        },
        {
            title: "CMS Development",
            Icon: PanelsTopLeft
        },
        {
            title: "Booking & Reservation Systems",
            Icon: CalendarCheck
        },
        {
            title: "Dashboard & Admin Panels",
            Icon: LayoutDashboard
        },
        {
            title: "Third-Party API Integration",
            Icon: Plug
        },
        {
            title: "Website Maintenance",
            Icon: Wrench
        }
    ];
    return (
        <div className='w-full font-body'>
            <div className="w-full h-80 px-7 py-4 overflow-hidden">
                <div className='w-full bg-linear-to-t from-transparent to-white dark:from-transparent dark:to-neutral-950 h-full rounded-xl border relative overflow-hidden '>
                    <div className='w-full h-7 rounded-tl-xl rounded-tr-xl border-b flex items-end '>
                        <div className='flex gap-1 px-4 py-2'>
                            <span className='w-2 h-2 rounded-full bg-red-400' />
                            <span className='w-2 h-2 rounded-full bg-yellow-400' />
                            <span className='w-2 h-2 rounded-full bg-green-400' />
                        </div>
                    </div>

                    <div className='font-body'>
                        <nav className='flex items-center justify-between border-b px-3 py-0. text-neutral-800 dark:text-white'>
                            <p className='text-[8px] font-bold '>MODLA</p>
                            <ul className='flex items-center gap-2 font-semibold text-[7px]   '>
                                <Link href={'/pricing'}>Pricing</Link>
                                <Link href={'/project'}>Work</Link>
                                <Link href={'/services'}>Services</Link>
                            </ul>

                            <button className='bg-blue-500 text-[8px] px-1 py-0.5 rounded-[2px] text-white'>Get Started</button>
                        </nav>

                        <div className='flex-1 flex items-center justify-center flex-col px-6 py-2 space-y-2'>
                            <h2 className='text-[16px] font-semibold text-gray-900 dark:text-white tracking-tight text-center leading-7 font-heading'>Custom <br /> Web App Development</h2>
                            <p className='text-[7px] font-medium text-neutral-500 tracking-tight text-center'>Build powerful, scalable web applications tailored to your business needs with our expert development services.</p>

                            <div className='flex items-center gap-2'>
                                <button onClick={() => router.push('/contact    ')} className='bg-blue-500 text-[7px] px-2 py-1 rounded-[2px] text-white cursor-pointer'>Get Started</button>
                                <button onClick={() => router.push('/project')} className='border hover:bg-neutral-100 dark:hover:bg-neutral-800 text-[7px] px-2 py-1 rounded-[2px] text-neutral-800 dark:text-neutral-50 dark:border-neutral-400 hover  cursor-pointer'>View Projects</button>
                            </div>
                        </div>



                        <div className='flex-1 flex items-center justify-center gap-2  px-6 py-2 mt-4'>
                            {Array.from({ length: 3 }).map((_, index) => {
                                return <div key={index} className='flex-1 h-14 border-t-2 border-r-2 border-l-2 border-neutral-300/40 dark:border-neutral-700 rounded-t-xl flex gap-1 flex-col px-1.5 py-1'>
                                    {Array.from({ length: 3 }).map((_, i) => {
                                        return <div key={i} className='w-full h-3 bg-neutral-200 dark:bg-neutral-700' />
                                    })}
                                </div>
                            })}

                        </div>

                    </div>

                </div>
            </div>

            {/* service details */}
            <Link href={'/service/web-development'} className='bg-linear-to-r from-neutral-50/50 via-[#F3F4F6] to-neutral-50/50 dark:from-neutral-950/50 dark:via-neutral-900/50 dark:to-neutral-950/50 w-full h-fit  shadow-[0_-4px_22px_rgba(0,0,0,0.08)] absolute top-72 px-6 py-2 space-y-7'>
                <div>
                    <h3 className='text-[16px] font-semibold tracking-tight'>Web Development</h3>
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
            </Link>
        </div>
    )
}
