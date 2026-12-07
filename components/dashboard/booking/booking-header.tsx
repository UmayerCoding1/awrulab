import { CalendarCheck, CalendarDays, List } from 'lucide-react'
import { cn } from "@/lib/utils";
import { playSound } from '@/lib/sound';



interface BookingHeaderProps {
    viewMode: "table" | "calendar";
    setViewMode: (viewMode: "table" | "calendar") => void;
}
export default function BookingHeader({ viewMode, setViewMode }: BookingHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
            <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 flex items-center gap-2.5">
                    <CalendarCheck className="size-6" />
                    Bookings Management
                </h1>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                    View upcoming client meetings, inspect booked slots, and confirm or
                    cancel reservations.
                </p>
            </div>

            <div className="flex items-center gap-2">
                <div className="flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-0.5 bg-neutral-100 dark:bg-neutral-900">
                    <button
                        type="button"
                        onClick={() => {
                            playSound('tap')
                            setViewMode("table")
                        }}
                        className={cn(
                            "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                            viewMode === "table"
                                ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs"
                                : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200",
                        )}
                    >
                        <List className="size-3.5" />
                        <span>List</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            playSound('tap')
                            setViewMode("calendar")
                        }}
                        className={cn(
                            "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                            viewMode === "calendar"
                                ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs"
                                : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200",
                        )}
                    >
                        <CalendarDays className="size-3.5" />
                        <span>Calendar</span>
                    </button>
                </div>
            </div>
        </div>
    )
}
