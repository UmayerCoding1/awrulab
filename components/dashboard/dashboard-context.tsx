'use client'

import React, { createContext, useContext, useState } from 'react'

export type WorkspaceType = 'awrulab' | 'career-os'

type DashboardContextType = {
    isSidebarOpen: boolean
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>
    isMobileOpen: boolean
    setIsMobileOpen: React.Dispatch<React.SetStateAction<boolean>>
    toggleSidebar: () => void
    toggleMobileSidebar: () => void
    workspace: WorkspaceType
    setWorkspace: (ws: WorkspaceType) => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export const DashboardProvider = ({ children }: { children: React.ReactNode }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [workspace, setWorkspace] = useState<WorkspaceType>('awrulab')

    const toggleSidebar = () => setIsSidebarOpen((prev) => !prev)
    const toggleMobileSidebar = () => setIsMobileOpen((prev) => !prev)

    return (
        <DashboardContext.Provider
            value={{
                isSidebarOpen,
                setIsSidebarOpen,
                isMobileOpen,
                setIsMobileOpen,
                toggleSidebar,
                toggleMobileSidebar,
                workspace,
                setWorkspace,
            }}
        >
            {children}
        </DashboardContext.Provider>
    )
}

export const useDashboard = () => {
    const context = useContext(DashboardContext)
    if (!context) {
        throw new Error('useDashboard must be used within a DashboardProvider')
    }
    return context
}
