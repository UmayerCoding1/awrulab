'use client'
import { TextMorph } from 'torph/react'



export const UseTorph = ({ children }: { children: React.ReactNode }) => {
    return (
        <TextMorph>{children}</TextMorph>
    )
}
