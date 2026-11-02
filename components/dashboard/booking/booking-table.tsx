'use client'
import React from 'react'
import BookingBadge from './booking-badge'
import { Loader2 } from 'lucide-react';
import { BookingTypeBadge } from './booking-type-badge';
import BookingActions from './booking-actions';


interface BookingTableProps {
    bookings: any[];
    isPending: boolean;
    error: Error | null;
}


export const BookingTable = ({ bookings, isPending, error }: BookingTableProps) => {

    const handleConfirm = (id: string) => {
        console.log("confirm", id);
    }

    const handleComplete = (id: string) => {
        console.log("complete", id);
    }

    const handleCancel = (id: string) => {
        console.log("cancel", id);
    }

    const handleView = (id: string) => {
        console.log("view", id);
    }
    return (
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-xs">
            {isPending ? (
                <div className="p-12 flex flex-col items-center justify-center text-neutral-500">
                    <Loader2 className="size-6 animate-spin" />
                    <p className="mt-2 text-xs">Loading bookings...</p>
                </div>
            ) : bookings.length === 0 ? (
                <div className="p-12 text-center text-xs text-neutral-500">
                    No bookings match your current filters.
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-neutral-50 dark:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 font-semibold uppercase text-[10px] tracking-wider">
                            <tr>
                                <th className="py-3 px-4">Client</th>
                                <th className="py-3 px-4">Date & Time</th>
                                <th className="py-3 px-4">Type</th>
                                <th className="py-3 px-4">Service</th>
                                <th className="py-3 px-4">Status</th>
                                <th className="py-3 px-4">Budget</th>
                                <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-neutral-700 dark:text-neutral-300">
                            {bookings.map((booking: any) => (
                                <tr
                                    key={booking.id}
                                    className="hover:bg-neutral-50/50 dark:hover:bg-neutral-950/30 transition-colors"
                                >
                                    <td className="py-3 px-4">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                                                {booking.clientName}
                                            </span>
                                            <span className="text-[11px] text-neutral-500">
                                                {booking.clientEmail}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-3 px-4 whitespace-nowrap">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-neutral-900 dark:text-neutral-100">
                                                {booking.date}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-3 px-4 whitespace-nowrap text-neutral-500">
                                        <BookingTypeBadge value={booking.type} />
                                    </td>

                                    <td className="py-3 px-4 whitespace-nowrap">
                                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100"> {booking.service ? booking.service : 'N/A'}</p>
                                    </td>

                                    <td className="py-3 px-4 max-w-xs truncate text-neutral-500 text-[11px]">
                                        <BookingBadge value={booking.status} />
                                    </td>

                                    <td>
                                        <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100"> {booking.budget ? booking.budget : 'N/A'}</span>
                                    </td>

                                    <td className="py-3 px-4 text-right whitespace-nowrap">
                                        <BookingActions
                                            status={booking.status}
                                            onConfirm={() => handleConfirm(booking.id)}
                                            onComplete={() => handleComplete(booking.id)}
                                            onCancel={() => handleCancel(booking.id)}
                                            onView={() => handleView(booking.id)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
