import { CircleCheck } from 'lucide-react'
import React from 'react'

export enum NotificationType {
    BOOKING_CREATED = "BOOKING_CREATED",
    BOOKING_CONFIRMED = "BOOKING_CONFIRMED",
    BOOKING_CANCELLED = "BOOKING_CANCELLED",
    BOOKING_STATUS_CHANGED = "BOOKING_STATUS_CHANGED",

    PAYMENT_RECEIVED = "PAYMENT_RECEIVED",
    PAYMENT_FAILED = "PAYMENT_FAILED",
    PAYMENT_REFUNDED = "PAYMENT_REFUNDED",

    USER_REGISTERED = "USER_REGISTERED",
    USER_LOGIN = "USER_LOGIN",

    LEAD_CREATED = "LEAD_CREATED",
    LEAD_UPDATED = "LEAD_UPDATED",

    CLIENT_CREATED = "CLIENT_CREATED",

    PROJECT_CREATED = "PROJECT_CREATED",
    PROJECT_UPDATED = "PROJECT_UPDATED",
    PROJECT_STATUS_CHANGED = "PROJECT_STATUS_CHANGED",

    TEMPLATE_PURCHASED = "TEMPLATE_PURCHASED",
    TEMPLATE_UPDATED = "TEMPLATE_UPDATED",

    SERVICE_REQUEST_CREATED = "SERVICE_REQUEST_CREATED",

    SYSTEM = "SYSTEM",
}

interface NotificationTypeProps {
    nType: NotificationType
}



export const NotificationIcon = ({ nType }: NotificationTypeProps) => {
    return (
        <div className=" ">
            {nType === NotificationType.BOOKING_CANCELLED && <div>xxx</div>}
            {nType === NotificationType.BOOKING_CONFIRMED && <CircleCheck className='w-8 h-8 text-white fill-green-500' />}
            {nType === NotificationType.PAYMENT_RECEIVED && <CreditCardCheck />}
        </div>
    )
}


const CreditCardCheck = () => {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-credit-card-check preview-icon text-green-500"><path d="M12.5 19H4a2 2 0 01-2-2V7a2 2 0 012-2h16a2 2 0 012 2v4" /><path d="M2 10h20" /><path d="M6 14h2" /><path d="m16 17 2 2 4-4" /></svg>
}