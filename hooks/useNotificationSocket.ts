import { useSocket } from "@/provider/socket-provider";
import { useEffect } from "react";

export interface Notification {
    id: string;
    userId: string;
    title: string;
    message: string;
    type: string;
    priority: string;
    isRead: boolean;
    actionUrl?: string | null;
    createdAt: string;
}

export const useNotificationSocket = (
    onNotification: (notification: Notification) => void
) => {
    const socket = useSocket();

    useEffect(() => {
        if (!socket) return;

        const handleNewNotification = (notification: Notification) => {
            onNotification(notification);
        };

        socket.on("notification:new", handleNewNotification);

        return () => {
            socket.off("notification:new", handleNewNotification);
        };
    }, [socket, onNotification]);
}