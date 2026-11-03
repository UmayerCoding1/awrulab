'use client'
import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query'
import { ThemeProvider } from "@/provider/theme-provider"
import { ToastProvider } from "@/provider/toster-provider"
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'
import { keyboardShortcuts } from '@/config/keyboard-shortcuts'
import { SocketProvider } from '@/provider/socket-provider'
import AuthProvider from '@/provider/auth-provider'


const queryClient = new QueryClient()
export const LayoutWaper = ({ children }: { children: React.ReactNode }) => {
    useKeyboardShortcuts(keyboardShortcuts)


    return (
        <QueryClientProvider client={queryClient}>
            <SocketProvider>

                <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                    <ToastProvider>
                        <AuthProvider>

                            {children}
                        </AuthProvider>
                    </ToastProvider>
                </ThemeProvider>
            </SocketProvider>
        </QueryClientProvider>
    )
}
