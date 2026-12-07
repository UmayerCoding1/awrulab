import { BookingStatus } from '@/moke-data/booking-data'
import { cn } from '@/lib/utils'
import { Search } from 'lucide-react'
import React from 'react'
import { Input } from '@/components/ui/input'
import { playSound } from '@/lib/sound'


interface BookingFilterProps {
    searchTerm: string;
    setSearchTerm: (searchTerm: string) => void;
    statusFilter: "ALL" | BookingStatus;
    setStatusFilter: (statusFilter: "ALL" | BookingStatus) => void;
}

export const BookingFilter = ({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }: BookingFilterProps) => {
    return (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-2.5 size-4 text-neutral-400" />
                <Input
                    type="text"
                    placeholder="Search by client name, email, or date..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 h-9 text-xs bg-white dark:bg-neutral-900"
                />
            </div>

            <div className="flex items-center gap-1.5">
                {(["ALL", "CONFIRMED", "CANCELLED"] as const).map((status) => (
                    <button
                        key={status}
                        type="button"
                        onClick={() => {
                            playSound('tap')
                            setStatusFilter(status)
                        }}
                        className={cn(
                            "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                            statusFilter === status
                                ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white"
                                : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800",
                        )}
                    >
                        {status === "ALL"
                            ? "All Bookings"
                            : status.charAt(0) + status.slice(1).toLowerCase()}
                    </button>
                ))}
            </div>
        </div>
    )
}
