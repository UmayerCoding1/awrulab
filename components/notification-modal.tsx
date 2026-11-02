'use client'

import { Bell, CircleX, ExternalLink, Inbox, Loader2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { NotificationIcon, NotificationType } from './notification-icon';
import { PrimaryButton } from './primary-button';
import axiosInstance, { ApiResponse } from '@/lib/axios';

type IModalProps = {
    open: boolean
    onClose: (value: boolean) => void
    loading: boolean
    error: string
    unreadCount: number
    filteredNotifications: any[]
    refetch: () => void
    notifications: any[]
}

const BtnText = ({ nType }: { nType: NotificationType }) => {
    return <p className='text-xs'>

        {nType === NotificationType.BOOKING_CONFIRMED ? (
            "Booking details"
        ) : (
            "See details"
        )}
    </p>
}

export const NotificationModal = ({ open, onClose, loading, error, unreadCount, filteredNotifications, refetch, notifications }: IModalProps) => {
    const router = useRouter()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, []);


    const handleNotificationRead = async (id: string) => {
        try {
            const response: ApiResponse = await axiosInstance.patch(`/notification/${id}/read`);
            if (response.success) {
                refetch();
            }
            console.log(response)
        } catch (error) {
            console.log(error)
        }
    }

    if (!open || !mounted) return null

    return createPortal(
        <div
            className="fixed w-full h-screen inset-0 z-[9999] flex items-center justify-center bg-black/40 dark:bg-white/10 backdrop-blur-[2px]"
            onClick={() => onClose(false)}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="notification-title"
                onClick={(event) => event.stopPropagation()}
                className="absolute top-0 right-0 flex h-screen max-h-screen w-full max-w-100 flex-col overflow-hidden  border border-neutral-200 dark:border-neutral-800  bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 dark:border-neutral-800">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2
                                id="notification-title"
                                className="text-lg font-semibold text-neutral-900 dark:text-white"
                            >
                                Notifications
                            </h2>

                            {unreadCount > 0 && (
                                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                                    {unreadCount} new
                                </span>
                            )}
                        </div>

                        <p className="mt-1 text-xs text-neutral-500">
                            Stay updated with your latest activity
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onClose(false)}
                        className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        aria-label="Close notifications"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Notification List */}
                <div className="flex-1 overflow-y-auto">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center gap-3 py-16">
                            <Loader2 className="animate-spin text-blue-600" size={26} />
                            <p className="text-sm text-neutral-500">
                                Loading notifications...
                            </p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center gap-3 py-12">
                            <p className="text-sm text-red-500">{error}</p>

                            <button
                                onClick={() => refetch()}
                                className="text-sm font-medium text-blue-600 hover:underline"
                            >
                                Try again
                            </button>
                        </div>
                    ) : filteredNotifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900">
                                <Inbox size={25} className="text-neutral-400" />
                            </div>

                            <h3 className="font-medium text-neutral-800 dark:text-neutral-200">
                                No notifications yet
                            </h3>

                            <p className="mt-1 text-sm text-neutral-500">
                                You&apos;re all caught up!
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-1.5 px-1 ">
                            {filteredNotifications.map((notification) => (
                                <div
                                    key={notification.id}

                                    className={`group relative flex w-full gap-3 p-3 mt-1 text-left transition-colors rounded-lg hover:bg-white dark:hover:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 ${!notification.isRead
                                        ? "bg-neutral-200 dark:bg-blue-500/[0.04]"
                                        : ""
                                        }`}
                                >

                                    <NotificationIcon nType={notification.type} />



                                    {!notification.isRead && (
                                        <span className="absolute left-0.5 top-0.5 size-1.5 rounded-full bg-blue-600 ring-2 ring-white dark:ring-neutral-950" />
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3
                                                className={`text-sm ${notification.isRead
                                                    ? "font-medium text-neutral-700 dark:text-neutral-300"
                                                    : "font-semibold text-neutral-900 dark:text-white"
                                                    }`}
                                            >
                                                {notification.title}
                                            </h3>
                                        </div>

                                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-neutral-500">
                                            {notification.message}
                                        </p>

                                        <div className="mt-2 flex items-center gap-2">
                                            <PrimaryButton onClick={() => {
                                                router.push(notification.actionUrl);
                                                handleNotificationRead(notification.id)
                                            }} className='h-9 min-h-9 rounded-md' childBtnStyleClass='px-2 rounded-md'>
                                                <BtnText nType={notification.type} />
                                            </PrimaryButton>
                                            <PrimaryButton onClick={() => handleNotificationRead(notification.id)} variant='outline' className='h-9 min-h-9 rounded-md ' childBtnStyleClass='px-2 rounded-md'>
                                                <CircleX className='size-4 -mt-0.5' />
                                                <p className='text-xs font-medium'>Dismiss</p>
                                            </PrimaryButton>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-neutral-100 px-5 py-3 dark:border-neutral-800">
                    <span className="text-xs text-neutral-500">
                        {filteredNotifications.length} notifications loaded
                    </span>

                    <button
                        type="button"
                        onClick={() => {
                            onClose(false);
                            router.push("/dashboard/notifications");
                        }}
                        className="text-xs font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                    >
                        View all notifications
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}
