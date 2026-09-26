// Toast.tsx
import React, { useEffect, useState, createContext, useContext, useCallback } from 'react'

type ToastVariant = 'success' | 'error' | 'info' | 'warning'

interface ToastData {
    id: number
    title: string
    subTitle?: string
    variant?: ToastVariant
    duration?: number
}


const variantStyles: Record<ToastVariant, string> = {
    success: '',
    error: 'border-red-500/30 dark:border-red-500/40',
    info: 'border-blue-500/30 dark:border-blue-500/30',
    warning: 'border-yellow-500/30 dark:border-yellow-500/30',
}



export const Toast = ({
    id,
    title,
    subTitle,
    variant = 'info',
    duration = 3000,
    onClose,
}: ToastData & { onClose: () => void }) => {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const showTimer = setTimeout(() => setVisible(true), 10)
        const hideTimer = setTimeout(() => setVisible(false), duration - 300)
        const removeTimer = setTimeout(onClose, duration)
        return () => {
            clearTimeout(showTimer)
            clearTimeout(hideTimer)
            clearTimeout(removeTimer)
        }
    }, [duration, onClose])

    return (
        <div
            className={`group min-w-96 relative border shadow-lg rounded-md p-3 pr-8 transition-all duration-300 ease-in-out bg-white dark:bg-neutral-900
      ${variantStyles[variant]}
      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
        >
            <button
                onClick={onClose}
                className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full p-1 hover:bg-black/10"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
            </button>
            <p className="font-semibold text-sm">{title}</p>
            {subTitle && <p className="text-xs mt-1 opacity-80">{subTitle}</p>}
        </div>
    )
}

