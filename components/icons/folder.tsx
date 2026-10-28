import { cn } from '@/lib/utils'
import React from 'react'

interface FolderProps {
    id: string
    name?: string;
    lastModified?: string;
    totalFile?: number
}
// #5DA7DC
export const FolderIcon = ({ totalFile = 3, name, lastModified }: FolderProps) => {
    return (
        <div className=' flex flex-col items-center gap-2 my-3 '>
            <div className='relative  w-44 h-40 bg-[#5DA7DC] rounded-[10px] shadow-md cursor-pointer active:scale-95 transition-all'>


                <div className='flex w-full h-full px-4 pb-4 pt-2 relative'>
                    {Array.from({ length: totalFile >= 3 ? 3 : totalFile === 0 ? 0 : 1 }).map((_, i) => (
                        <div key={i} className={cn(
                            'bg-white h-[85%] rounded-lg -rotate-6 absolute border flex flex-col justify-between px-2 py-1 ',
                            i === 0 && 'left-4 bottom-[3px]  z-15',
                            i === 1 && 'left-10  bottom-1.5 z-10',
                            i === 2 && 'left-16  bottom-1.5 z-5',
                            totalFile >= 3 ? ' w-[55%]' : 'w-[80%]'
                        )} >
                            {Array.from({ length: 7 }).map((_, i) => (
                                <div key={i} className='w-full h-1.5 bg-neutral-200 rounded-full' />
                            ))}
                        </div>
                    ))}
                </div>


                <div className=' w-50  h-[80%] absolute bottom-0 -left-2 z-40  rounded-[10px] flex overflow-hidden'>
                    <div className='w-[60%] h-full bg-linear-to-b from-[#5DA7DC]/40 to-[#5DA7DC]  rounded-tr-[20px]'></div>
                    <div className='w-[40%] h-[80]  bg-linear-to-b from-[#5DA7DC]/40 to-[#5DA7DC] absolute bottom-0 right-1 rounded-tl-[2px] rounded-tr-[20px]'></div>
                </div>

            </div>

            <div className='flex flex-col items-center'>
                <p className='text-lg font-semibold '>{name}</p>
                <p className='text-sm text-neutral-500 font-medium'>Last Update {lastModified}</p>
            </div>
        </div>
    )
}
