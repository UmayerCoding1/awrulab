import { Input } from '@/components/ui/input'
import { FileText, Globe, Info, MapPin, NotepadTextDashed } from 'lucide-react'
import React from 'react'
import { LeadFormInput } from './add-leads'

interface AditionalInformationProps {
    formData: LeadFormInput
    errors: { name?: string; email?: string }
    handleChange: (field: keyof LeadFormInput, value: any) => void
}


export const AditionalInformation = ({ formData, errors, handleChange }: AditionalInformationProps) => {
  return (
    <div  className='px-2 py-4 shadow rounded-lg border border-neutral-300 '>
        <div className='flex items-center gap-2'>
                <FileText className='size-4' />
                <h2 className='text-[10px] font-semibold'>Aditional information</h2>
            </div>

            
            <div className='mt-4 space-y-4'>
                <div className='flex gap-2 items-center justify-between'>
                    <div className='flex items-center gap-1'>
                        <Globe className='size-4 mb-1' />
                        <span className='text-[10px] font-semibold'>Country </span>
                    </div>
                    <span>:</span>
                    <Input className='w-54' type='text' placeholder='Enter country' value={formData.country} onChange={(e) => handleChange('country', e.target.value)} />
                </div>
                <div className='flex gap-2 items-center justify-between'>
                    <div className='flex items-center gap-1'>
                        <MapPin className='size-4 mb-1' />
                        <span className='text-[10px] font-semibold'>Address </span>
                    </div>
                    <span>:</span>
                    <Input className='w-54' type='text' placeholder='Enter address' value={formData.address} onChange={(e) => handleChange('address', e.target.value)} />
                </div>
                <div className='flex gap-2 items-center justify-between'>
                    <div className='flex items-center gap-1'>
                        <BuildingComplexIcon /> 
                        <span className='text-[10px] font-semibold'>City</span>
                    </div>
  <span>:</span>
                    <Input className='w-54' type='text' placeholder='Enter city' value={formData.city} onChange={(e) => handleChange('city', e.target.value)} />
                </div>
                <div className='flex gap-2 items-center justify-between'>
                    <div className='flex items-center gap-1'>
                        <NotepadTextDashed className='size-4 mb-1' />
                        <span className='text-[10px] font-semibold'>Zipcode </span>
                    </div>
                    <span>:</span>
                    <Input className='w-54' type='text' placeholder='Enter zipcode' value={formData.zipcode} onChange={(e) => handleChange('zipcode', e.target.value)} />
                </div>
            </div>
    </div>
  )
}


const BuildingComplexIcon = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide size-4 lucide-building-complex preview-icon"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>
    )
}