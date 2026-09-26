
'use client'

import { ThemeProvider } from "@/provider/theme-provider"
import { ToastProvider } from "@/provider/toster-provider"

export const LayoutWaper = ({ children }: { children: React.ReactNode }) => {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <ToastProvider>

                {children}
            </ToastProvider>
        </ThemeProvider>
    )
}
