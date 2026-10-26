'use client'
import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query'
import { ThemeProvider } from "@/provider/theme-provider"
import { ToastProvider } from "@/provider/toster-provider"
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'


const queryClient = new QueryClient()
export const LayoutWaper = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (
                e.ctrlKey &&
                e.key.toLowerCase() === 'm' &&
                !e.repeat
            ) {
                e.preventDefault()
                router.push('/dashboard/media')
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [router])
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                <ToastProvider>
                    {children}
                </ToastProvider>
            </ThemeProvider>
        </QueryClientProvider>
    )
}
