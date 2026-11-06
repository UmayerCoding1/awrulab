'use client'

import axiosInstance, { ApiResponse } from "@/lib/axios";
import { useAuthStore } from "@/store/auth.store"
import { createGuestData } from "@/utils/createGuestdata";
import { useEffect } from "react";


export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const { setUser } = useAuthStore();
    const gustUser =

        useEffect(() => {
            const initializeAuth = async () => {
                try {
                    const res: ApiResponse = await axiosInstance.get('/auth/me');
                    if (res.success) {
                        setUser(res.data);
                    }
                } catch (error) {
                    console.log(error)
                }
            }

            initializeAuth();
        }, [setUser]);

    useEffect(() => {
        createGuestData();
    }, [])


    return <>
        {children}
    </>

}