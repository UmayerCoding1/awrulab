'use client'
import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query'
import { ThemeProvider } from "@/provider/theme-provider"
import { ToastProvider } from "@/provider/toster-provider"


const queryClient = new QueryClient()
export const LayoutWaper = ({ children }: { children: React.ReactNode }) => {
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
