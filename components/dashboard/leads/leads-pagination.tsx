'use client'

import React from 'react'
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface LeadsPaginationProps {
    currentPage: number
    totalPages: number
    pageSize: number
    totalItems: number
    onPageChange: (page: number) => void
    onPageSizeChange?: (pageSize: number) => void
    pageSizeOptions?: number[]
}

export function LeadsPagination({
    currentPage,
    totalPages,
    pageSize,
    totalItems,
    onPageChange,
    onPageSizeChange,
    pageSizeOptions = [10, 15, 25, 50, 100],
}: LeadsPaginationProps) {
    const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
    const endItem = Math.min(currentPage * pageSize, totalItems)

    const getPageNumbers = () => {
        const pages: (number | string)[] = []
        const maxVisible = 5

        if (totalPages <= maxVisible + 2) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
        } else {
            pages.push(1)

            if (currentPage > 3) {
                pages.push('dots-prev')
            }

            const start = Math.max(2, currentPage - 1)
            const end = Math.min(totalPages - 1, currentPage + 1)

            for (let i = start; i <= end; i++) {
                pages.push(i)
            }

            if (currentPage < totalPages - 2) {
                pages.push('dots-next')
            }

            pages.push(totalPages)
        }

        return pages
    }

    const pages = getPageNumbers()

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-2.5 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs select-none">
            <div className="flex items-center gap-4 text-neutral-500 dark:text-neutral-400">
                <span>
                    Showing <strong className="font-semibold text-neutral-900 dark:text-white">{startItem}</strong> to{' '}
                    <strong className="font-semibold text-neutral-900 dark:text-white">{endItem}</strong> of{' '}
                    <strong className="font-semibold text-neutral-900 dark:text-white">{totalItems}</strong> leads
                </span>

                {onPageSizeChange && (
                    <div className="hidden md:flex items-center gap-1.5">
                        <span>Rows per page:</span>
                        <select
                            value={pageSize}
                            onChange={(e) => {
                                onPageSizeChange(Number(e.target.value))
                                onPageChange(1)
                            }}
                            className="h-7 px-2 bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-md text-neutral-900 dark:text-white outline-none cursor-pointer text-xs"
                        >
                            {pageSizeOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-1">
                <button
                    type="button"
                    onClick={() => onPageChange(1)}
                    disabled={currentPage <= 1}
                    className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="First page"
                >
                    <ChevronsLeft size={14} />
                </button>

                <button
                    type="button"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="Previous page"
                >
                    <ChevronLeft size={14} />
                </button>

                <div className="hidden sm:flex items-center gap-1">
                    {pages.map((p, idx) => {
                        if (typeof p === 'string') {
                            return (
                                <span
                                    key={`${p}-${idx}`}
                                    className="px-2 py-1 text-neutral-400 dark:text-neutral-500"
                                >
                                    …
                                </span>
                            )
                        }

                        const isActive = p === currentPage
                        return (
                            <button
                                key={p}
                                type="button"
                                onClick={() => onPageChange(p)}
                                className={cn(
                                    'min-w-7 h-7 px-2 rounded-md text-xs font-medium transition-colors',
                                    isActive
                                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold'
                                        : 'border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                                )}
                            >
                                {p}
                            </button>
                        )
                    })}
                </div>

                <div className="sm:hidden px-2 text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                    {currentPage} / {totalPages}
                </div>

                <button
                    type="button"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="Next page"
                >
                    <ChevronRight size={14} />
                </button>

                <button
                    type="button"
                    onClick={() => onPageChange(totalPages)}
                    disabled={currentPage >= totalPages}
                    className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="Last page"
                >
                    <ChevronsRight size={14} />
                </button>
            </div>
        </div>
    )
}
