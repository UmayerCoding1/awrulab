import React from 'react'

import { MessageSquareText, Video, AlertCircle } from 'lucide-react'

enum BookingType {

    MESSAGE = 'MESSAGE',
    MEETING = 'MEETING',
}

export const BookingTypeBadge = ({ value }: { value: BookingType }) => {
    return (
        <>
            {value === BookingType.MESSAGE && styleBookingType(value)}
            {value === BookingType.MEETING && styleBookingType(value)}
        </>
    )
}


const styleBookingType = (type: BookingType) => {
    if (type === BookingType.MESSAGE) return <div className="flex items-center gap-2 bg-violet-100 px-2 py-1 rounded-full border border-violet-400">
        <MessageSquareText size={13} className="text-violet-500" />
        <p className="text-xs font-medium text-violet-600">Message</p>
    </div>

    if (type === BookingType.MEETING)
        return <div className="flex items-center gap-2 bg-blue-100 px-2 py-1 rounded-full border border-blue-400">
            <Video size={13} className="text-blue-500" />
            <p className="text-xs font-medium text-blue-600">Meeting</p>
        </div>

    return <div className="flex items-center gap-2 bg-red-100 px-2 py-1 rounded-full border border-red-400">
        <AlertCircle size={13} className="text-red-500" />
        <p className="text-xs font-medium text-red-600">Unknown</p>
    </div>
}