import ServiceAnalytics from '@/components/dashboard/service/service-analytics'
import { ServiceHeader } from '@/components/dashboard/service/service-header'
import React from 'react'

export default function page() {
  return (
    <div className=''>
      <ServiceHeader/>
      <ServiceAnalytics/>
    </div>
  )
}
