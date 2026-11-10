import { Lock, Plus } from 'lucide-react'
import React from 'react'

export const PrivateKeyHeader = ({ handleOpenAddModal }: { handleOpenAddModal: () => void }) => {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 dark:border-neutral-800 pb-6">
            <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                    <div className="size-9 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 flex items-center justify-center text-[#2563EB]">
                        <Lock className="size-4.5" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white font-heading">
                        Private Key Store
                    </h1>
                </div>
                <p className="text-sm text-[#6B7280] dark:text-neutral-400">
                    Securely store and manage your API keys, tokens, and other sensitive credentials.
                </p>
            </div>
            <button
                type="button"
                onClick={handleOpenAddModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium shadow-xs transition-colors cursor-pointer shrink-0"
            >
                <Plus className="size-4 stroke-[2.5]" />
                <span>Add New Key</span>
            </button>
        </div>
    )
}
