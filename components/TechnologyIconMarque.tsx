'use client';
import React from 'react';
import Marquee from "react-fast-marquee";
import { TechnologyIconCard } from './card/TechnologyIconCard';
import { technologies } from '@/lib/technologies';
import { useTheme } from 'next-themes';


export const TechnologyIconMarque = () => {
    const { theme } = useTheme();
    return (
        <div className='space-y-4'>
            <Marquee pauseOnHover>
                {technologies.map((tech, index) => {
                    console.log(tech.icon.dark)
                    const icon = theme === 'dark' ? tech.icon.dark : tech.icon.light;
                    return <TechnologyIconCard key={index} name={tech.name} icon={!tech.icon.dark ? tech.icon.light : icon || ''} />
                })}
            </Marquee>
            <Marquee direction='right' pauseOnHover>
                {technologies.map((tech, index) => {
                    console.log(tech.icon.dark)
                    const icon = theme === 'dark' ? tech.icon.dark : tech.icon.light;
                    return <TechnologyIconCard key={index} name={tech.name} icon={!tech.icon.dark ? tech.icon.light : icon || ''} />
                })}
            </Marquee>



        </div>
    )
}
