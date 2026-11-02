
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Bell,
    X,
    CheckCheck,
    Loader2,
    Inbox,
    ExternalLink,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
    Notification,
    useNotificationSocket,
} from "@/hooks/useNotificationSocket";

const API_URL = "http://localhost:7000/api/v1/notification";

interface NotificationResponse {
    success: boolean;
    data: Notification[];
    meta?: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
}

export default function NotificationDropdown() {
    const router = useRouter();

    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");



    const fetchNotifications = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_URL}?page=1&limit=50`,
                {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch notifications");
            }

            const result: NotificationResponse = await response.json();

            setNotifications(result.data ?? []);
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }, []);


    const filteredNotifications = useMemo(() => {
        if (!Array.isArray(notifications)) return [];
        return notifications.filter((n) => !n.isRead);
    }, [notifications]);

    const unreadCount = filteredNotifications.length;

    const handleNewNotification = useCallback(
        (notification: Notification) => {
            setNotifications((prev) => {
                if (prev.some((item) => item.id === notification.id)) {
                    return prev;
                }

                return [notification, ...prev];
            });
        },
        []
    );

    useNotificationSocket(handleNewNotification);

    useEffect(() => {
        if (isOpen) {
            fetchNotifications();
        }
    }, [isOpen, fetchNotifications]);

    const handleNotificationClick = (notification: Notification) => {
        setIsOpen(false);

        if (notification.actionUrl) {
            router.push(notification.actionUrl);
        }
    };

    return (
        <>
            {/* Notification Bell */}
            <button
                type="button"
                aria-label="Notifications"
                onClick={() => setIsOpen(true)}
                className="relative rounded-lg p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
                <Bell size={19} />

                {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex size-[19px] items-center justify-center rounded-full bg-blue-600 text-[10px] font-semibold text-white ring-2 dark:ring-neutral-950">
                        {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                )}
            </button>

            {/* Notification Dialog */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 p-4 pt-[10vh] backdrop-blur-[2px]"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="notification-title"
                        onClick={(event) => event.stopPropagation()}
                        className="flex max-h-[75vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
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
                                onClick={() => setIsOpen(false)}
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
                                        onClick={fetchNotifications}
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
                                <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                                    {filteredNotifications.map((notification) => (
                                        <button
                                            key={notification.id}
                                            type="button"
                                            onClick={() =>
                                                handleNotificationClick(notification)
                                            }
                                            className={`group flex w-full gap-3 px-5 py-4 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900 ${!notification.isRead
                                                ? "bg-blue-50/50 dark:bg-blue-500/[0.04]"
                                                : ""
                                                }`}
                                        >
                                            <div className="relative mt-1 flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                                                <Bell size={16} />

                                                {!notification.isRead && (
                                                    <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-blue-600 ring-2 ring-white dark:ring-neutral-950" />
                                                )}
                                            </div>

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

                                                    {notification.actionUrl && (
                                                        <ExternalLink
                                                            size={14}
                                                            className="shrink-0 text-neutral-400 opacity-0 transition group-hover:opacity-100"
                                                        />
                                                    )}
                                                </div>

                                                <p className="mt-1 line-clamp-2 text-xs leading-5 text-neutral-500">
                                                    {notification.message}
                                                </p>

                                                <div className="mt-2 flex items-center gap-2">
                                                    <span className="text-[11px] text-neutral-400">
                                                        {new Date(
                                                            notification.createdAt
                                                        ).toLocaleString()}
                                                    </span>

                                                    <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] text-neutral-500 dark:bg-neutral-800">
                                                        {notification.priority}
                                                    </span>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between border-t border-neutral-100 px-5 py-3 dark:border-neutral-800">
                            <span className="text-xs text-neutral-500">
                                {notifications.length} notifications loaded
                            </span>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    router.push("/dashboard/notifications");
                                }}
                                className="text-xs font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                            >
                                View all notifications
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
