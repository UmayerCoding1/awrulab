import { cn } from '@/lib/utils'
import React from 'react'

export const ComingSoon = ({
    title = 'Coming Soon',
    description = 'This feature is currently under development. Please check back later.',
    className,
}: {
    title?: string
    description?: string
    className?: string
}) => {
    return (
        <div className={cn('flex flex-col items-center justify-center gap-3 py-20 text-center', className)}>
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="text-muted-foreground max-w-md">{description}</p>
        </div>
    )
}
