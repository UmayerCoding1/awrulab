'use client';
import { ServiceAnalytics, ServiceFilter, ServiceHeader,ServiceTable } from "@/components/dashboard/service";

export default function page() {
  return (
    <div className='space-y-2'>
      <ServiceHeader/>
      <ServiceAnalytics/>
      <ServiceFilter/>
      <ServiceTable/>
    </div>
  )
}
