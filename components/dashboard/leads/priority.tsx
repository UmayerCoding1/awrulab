import { LeadPriority } from '@/lib/lead-mock-data'
import React from 'react'

export const Priority = ({ status }: { status: LeadPriority }) => {
    const activeBars = {
        LOW: 1,
        MEDIUM: 3,
        HIGH: 5,
    }[status]

    const activeColor = {
        LOW: 'bg-neutral-700',
        MEDIUM: 'bg-yellow-400',
        HIGH: 'bg-green-500',
    }[status]

    return (
        <div className='flex h-6 w-6.5 justify-between items-end gap-[0.5px]'>
            {[1, 2, 3, 4, 5].map((bar) => (
                <div
                    key={bar}
                    className={`w-1 rounded-t-2xl ${bar <= activeBars
                            ? activeColor
                            : 'bg-neutral-200'
                        } ${bar === 1
                            ? 'h-1.5'
                            : bar === 2
                                ? 'h-2.5'
                                : bar === 3
                                    ? 'h-3'
                                    : bar === 4
                                        ? 'h-4'
                                        : 'h-5'
                        }`}
                />
            ))}
        </div>
    )
}