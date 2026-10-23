import Contact from '@/components/contact/contact'
import React, { Suspense } from 'react'
import { Loader2 } from 'lucide-react'

export default function ContactPage() {
  return (
    <Suspense fallback={<div className='flex items-center justify-center h-screen'><Loader2 className='w-8 h-8 animate-spin' /></div>}>
      <Contact />
    </Suspense>
  )
}
