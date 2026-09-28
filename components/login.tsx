'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Check, AlertCircle } from 'lucide-react'
import { Logo } from '@/components/logo'
import { IconGithub, IconGoogle } from '@/components/svg'
import ThemeToggle from '@/components/theme-toggle'
import { cn } from '@/lib/utils'
import { PrimaryButton } from './primary-button'
import { Toast } from './toast'
import { useToast } from '@/provider/toster-provider'
import axios from 'axios';
export const Login = () => {
    const [email, setEmail] = useState('');
    const { showToast } = useToast();




    const handleLogin = async () => {
        try {
            if (!email) {
                showToast({
                    title: 'Email is required',
                    subTitle: 'Please enter your email address.',
                    variant: 'error',
                    duration: 15000,
                });

                return;
            }
            // console.log(process.env.NEXT_PUBLIC_BACKEND_URL)
            const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/megic-link`, { email });
            console.log(res.data)
            if (res.data.success) {
                showToast({ title: `Check your email`, subTitle: 'Login link is send to this email address . Please check your inbox.', variant: 'success', duration: 1500 })
            }
        } catch (error: any) {
            console.log(error);
            showToast({
                title: 'Something went wrong',
                subTitle: `${error?.message}. Please try again.` || 'Failed to send login link. Please try again.',
                variant: 'error',
                duration: 2000
            });
        }
    };

    const handleSocileLogin = async () => {

    }
    return (
        <div className={cn(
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
                            onChange={(e) => setEmail(e.target.value)}
                            className='w-full border-[1.3px] rounded-sm px-2 py-1.5 outline-none border-neutral-200 placeholder:font-medium font-medium'
                            placeholder='name@example.com'
                        />
                    </div>

                    <PrimaryButton onClick={() => handleLogin()} className='w-full rounded-md' childBtnStyleClass='rounded-md py-1'>Sign In with Email</PrimaryButton>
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


        </div>
    )
}
