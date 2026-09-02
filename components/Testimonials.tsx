import React from 'react'
import { Container } from './container'
import Marquee from 'react-fast-marquee'
import { testimonials, TestimonialType } from '@/lib/mock-data'
import Image from 'next/image'
import { VerticalMarquee } from './VerticalMarquee'
import { Verify } from './svg/verify'

export const Testimonials = () => {
    return (
        // <Container>
        <div className=' flex  flex-col gap-10 items-center max-w-7xl py-10 mx-auto w-full'>

            <div className=' '>
                <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-center dark:text-white">Trusted by People Chosen by Brands</h2>
                <p className="mt-2 text-lg text-neutral-600 sm:text-center dark:text-neutral-200">Here's what some of our users have to say about AwruLab.</p>
            </div>

            <div className="w-full flex gap-2 h-screen overflow-hidden relative ">
                <div className='w-full h-40 bg-linear-to-b from-white to-transparent dark:from-black dark:to-transparent absolute z-100 top-0 left-0 ' />
                <div className='w-full h-40 bg-linear-to-t from-white to-transparent dark:from-black dark:to-transparent absolute z-100 bottom-0 left-0 ' />

                {['down', 'up', 'down'].map((direction, index) => (
                    <VerticalMarquee speed={direction === 'up' ? 200 : 40} direction={direction as "up" | "down"}>
                        {testimonials.map((testimonial, idx) => (
                            <div key={`${direction}-${idx}`} className='w-full border border-neutral-200  dark:border-neutral-800 rounded-2xl px-2 py-2 flex flex-col gap-4 bg-white dark:bg-neutral-900'>
                                <div className=' flex items-center gap-2 '>
                                    {testimonial.image === "" ? (
                                        <div className='bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-full w-12 h-12 flex items-center justify-center'>
                                            <p className='text-neutral-700 dark:text-neutral-300 font-bold uppercase'>
                                                {testimonial.name.charAt(0)}
                                            </p>
                                        </div>
                                    ) : (
                                        <Image
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            width={100}
                                            height={100}
                                            className='w-12 h-12 rounded-full object-cover'
                                        />
                                    )}

                                    <div>
                                        <div className='flex items-center gap-1'>
                                            <p className='font-medium'>{testimonial.name}</p>
                                            {testimonial.verify && <Verify />}
                                        </div>
                                        <p className='text-neutral-600 text-sm'>{testimonial.country}</p>
                                    </div>
                                </div>

                                <p className='text-sm text-neutral-800 dark:text-neutral-200'>{testimonial.review}</p>
                            </div>
                        ))}
                    </VerticalMarquee>
                ))}

            </div>
        </div>
        // </Container>
    )
}
