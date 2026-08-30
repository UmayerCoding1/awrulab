
'use client'

import { ThemeProvider } from "@/provider/theme-provider"

export const LayoutWaper = ({ children }: { children: React.ReactNode }) => {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
        </ThemeProvider>
    )
}
