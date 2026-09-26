import { Login } from '@/components/login'
import { Logo } from '@/components/logo'
import React from 'react'

export default function page() {
    return (
        <main className=' bg-linear-to-b from-[#96D1F1]  to-white dark:from-[#0b1727] dark:via-neutral-900 dark:to-neutral-950'>
            <div className='max-w-7xl mx-auto max-h-screen'>
                <Logo />
                <div className='flex items-center justify-center  h-[calc(100vh-80px)] '>

                    <Login />
                </div>
            </div>
        </main>
    )
}
