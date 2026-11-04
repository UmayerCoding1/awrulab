'use client'

import React, { useState } from 'react'
import { Logo } from '@/components/logo'
import { IconGithub, IconGoogle } from '@/components/svg'

import { cn } from '@/lib/utils'
import { PrimaryButton } from './primary-button'

import { useToast } from '@/provider/toster-provider'
import axios from 'axios';
export const Login = () => {
    const [email, setEmail] = useState('');
    const [showEmailSendSuccess, setShowEmailSendSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { showToast } = useToast();




    const handleLogin = async () => {
        try {
            setIsLoading(true);
            if (!email) {
                showToast({
                    title: 'Email is required',
                    subTitle: 'Please enter your email address.',
                    variant: 'error',
                    duration: 2000,
                });
                setIsLoading(false);
                return;
            }
            // console.log(process.env.NEXT_PUBLIC_BACKEND_URL)
            const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/megic-link`, { email });
            console.log(res.data)
            if (res.data.success) {
                showToast({ title: `Check your email`, subTitle: 'Login link is send to this email address . Please check your inbox.', variant: 'success', duration: 1500 });
                setShowEmailSendSuccess(true);
                setIsLoading(false);
            }
        } catch (error: any) {
            console.log(error);
            showToast({
                title: 'Something went wrong',
                subTitle: `${error?.message}. Please try again.` || 'Failed to send login link. Please try again.',
                variant: 'error',
                duration: 2000
            });
            setIsLoading(false)
        }
    };

    const handleSocileLogin = async () => {

    }
    return (
        <>

            {showEmailSendSuccess ? <div className="grid w-full min-h-[calc(100vh-30px)] grid-cols-[36.2%_27%_36.8%] grid-rows-[47vh_80px_1fr] border-l border-t border-[#e5e5e5]">

                {/* Top Left */}
                <div className="border-r border-b border-[#e5e5e5]" />

                {/* Top Center */}
                <div className="flex flex-col items-center justify-end border-r border-b border-[#e5e5e5] px-4 pb-6 text-center">
                    <h1 className="text-2xl font-semibold text-neutral-900">
                        Check your inbox
                    </h1>

                    <p className="mt-1 text-base leading-5 text-neutral-500">
                        We sent a sign-in link to <span className='font-medium text-black dark:text-white'>{email}</span> Open it on this device to continue.
                    </p>
                </div>

                {/* Top Right */}
                <div className="border-b border-[#e5e5e5]" />

                {/* Middle Left */}
                <div className="border-r border-b border-[#e5e5e5]" />

                {/* Middle Center */}
                <div className="flex items-center justify-center border-r border-b border-[#e5e5e5] p-2">
                    <div className="flex h-16 w-full  items-center justify-center gap-4 rounded-xl border border-neutral-200 bg-white shadow-sm">
                        {isLoading ? <button className="text-sm font-medium text-neutral-500 cursor-pointer hover:underline">
                            Sending..
                        </button> : <button onClick={() => handleLogin()} className="text-sm font-medium text-neutral-900 cursor-pointer hover:underline">
                            Resend link
                        </button>}

                        <span className="text-xs text-neutral-300">
                            ·
                        </span>

                        <button onClick={() => setShowEmailSendSuccess(false)} className="text-sm text-neutral-500 hover:text-neutral-800 cursor-pointer">
                            Change email
                        </button>
                    </div>
                </div>

                {/* Middle Right */}
                <div className="border-b border-[#e5e5e5]" />

                {/* Bottom Left */}
                <div className="border-r border-[#e5e5e5]" />

                {/* Bottom Center */}
                <div className="border-r border-[#e5e5e5]" />

                {/* Bottom Right */}
                <div />
            </div> : <div className={cn(
                ' w-110 px-2 py-4 rounded-lg border-neutral-300 ',

            )}>
                <div className='flex items-center flex-col justify-center gap-4'>
                    <Logo type='icon' />
                    <div className='text-center'>
                        <h2 className='text-2xl font-bold font-heading'>Login</h2>
                        <p className='text-base text-neutral-500 dark:text-neutral-200 font-medium'>Login to your Awrulab account</p>
                    </div>

                    <div className='w-full p-2  flex flex-col gap-5'>
                        <div className='w-full'>
                            <p className='text-base font-medium'>Email</p>
                            <input
                                type="email"
                                name=""
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='w-full border-[1.3px] rounded-sm px-2 py-1.5 outline-none border-neutral-200 placeholder:font-medium font-medium'
                                placeholder='name@example.com'
                            />
                        </div>

                        <PrimaryButton disabled={isLoading} onClick={() => handleLogin()} className='w-full rounded-md' childBtnStyleClass='rounded-md py-1'>{isLoading ? 'Sending Link..' : 'Sign In with Email'}</PrimaryButton>
                    </div>

                    <div className='relative  w-full'>
                        <div className='h-px w-full bg-white dark:bg-neutral-900'></div>
                        <div className='h-px w-full bg-neutral-200 dark:bg-neutral-800'></div>
                        <div className='shadow-input absolute inset-0 m-auto flex h-5 w-5 items-center justify-center rounded-xl bg-white dark:bg-neutral-800 dark:shadow-[0px_-1px_0px_0px_var(--neutral-700)]'>
                            <span className='!m-0 ml-[4px] inline-block h-3 w-3 !p-0 text-[10px] leading-[10px] font-bold text-neutral-400 dark:text-neutral-300 '>OR</span>
                        </div>
                    </div>

                    <div className='w-full flex flex-col gap-3'>
                        <PrimaryButton variant='outline' className='w-full h-10 min-h-10 rounded-md font-medium text-sm' >
                            <IconGoogle className='p-0.5' />
                            Login with Goole</PrimaryButton>
                        <PrimaryButton variant='outline' className='w-full h-10 min-h-10 rounded-md font-medium text-sm'>
                            <IconGithub className='p-0.5' />
                            Login with Github</PrimaryButton>
                    </div>
                </div>

                <div>

                </div>


            </div>}
        </>
    )
}
