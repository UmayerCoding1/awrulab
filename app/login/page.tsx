import { Login } from '@/components/login'
import { Logo } from '@/components/logo'
import React from 'react'

export default function page() {
    return (
        <main className=''>

            <div className='flex items-center justify-center w-full  h-[calc(100vh-80px)] '>

                <Login />

            </div>
        </main>
    )
}
