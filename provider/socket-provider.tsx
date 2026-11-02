
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Socket, io } from "socket.io-client";

const SocketContext = createContext<Socket | null>(null);

export const SocketProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [socket, setSocket] = useState<Socket | null>(null);

    useEffect(() => {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL_USE_SOCKET;

        if (!backendUrl) {
            console.error("Backend URL is missing");
            return;
        }

        const socketInstance = io(backendUrl, {
            withCredentials: true,
            transports: ["websocket", "polling"],
            autoConnect: true,
        });

        setSocket(socketInstance);

        socketInstance.on("connect", () => {
            console.log("Socket connected:", socketInstance.id);
        });

        socketInstance.on("connect_error", (error) => {
            console.error("Socket connection error:", error.message);
        });

        socketInstance.on("disconnect", (reason) => {
            console.log("Socket disconnected:", reason);
        });

        return () => {
            socketInstance.removeAllListeners();
            socketInstance.disconnect();
            setSocket(null);
        };
    }, []);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => useContext(SocketContext);
