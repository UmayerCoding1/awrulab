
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
import { useNotification } from "@/hooks/useNotification";
import { NotificationModal } from "./notification-modal";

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
    const { notifications, isLoading, refetch } = useNotification();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");






    const filteredNotifications = useMemo(() => {
        if (!Array.isArray(notifications)) return [];
        return notifications.filter((n) => !n.isRead);
    }, [notifications]);

    const unreadCount = filteredNotifications.length;

    const handleNewNotification = useCallback(
        (notification: Notification) => {

        },
        []
    );

    useNotificationSocket(handleNewNotification);
    return (
        <>
            {/* Notification Bell */}
            <button
                type="button"
                aria-label="Notifications"
                onClick={() => setIsOpen(true)}
                className="relative rounded-lg p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white cursor-pointer"
            >
                <Bell size={19} />

                {unreadCount > 0 && (
                    <span className="absolute right-0 -top-1 flex size-[16px] items-center justify-center rounded-full bg-blue-600 text-[9px] font-semibold text-white dark:ring-neutral-950">
                        {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                )}
            </button>

            {/* Notification Dialog */}
            {isOpen && (
                <NotificationModal
                    open={isOpen}
                    onClose={setIsOpen}
                    loading={loading}
                    error={error}
                    unreadCount={unreadCount}
                    filteredNotifications={filteredNotifications}
                    refetch={refetch}
                    notifications={notifications}
                />
            )}
        </>
    );
}
