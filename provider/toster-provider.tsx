import { Toast } from "@/components/toast";
import { createContext, useCallback, useContext, useState } from "react";

type ToastVariant = 'success' | 'error' | 'info' | 'warning'
interface ToastData {
    id: number
    title: string
    subTitle?: string
    variant?: ToastVariant
    duration?: number
}

interface ToastContextType {
    showToast: (toast: Omit<ToastData, 'id'>) => void
}

const ToastContext = createContext<ToastContextType | null>(null)
let idCounter = 0;


export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<ToastData[]>([])

    const showToast = useCallback((toast: Omit<ToastData, 'id'>) => {
        const id = ++idCounter
        setToasts((prev) => [...prev, { ...toast, id }])
    }, [])

    const removeToast = (id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex flex-col gap-2 z-50">
                {toasts.map((t) => (
                    <Toast key={t.id} {...t} onClose={() => removeToast(t.id)} />
                ))}
            </div>
        </ToastContext.Provider>
    )
}



export const useToast = () => {
    const ctx = useContext(ToastContext)
    if (!ctx) throw new Error('useToast must be used within ToastProvider')
    return ctx
}