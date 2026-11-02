

import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export const useNotification = () => {
    const { data: notifications = [], isLoading, refetch } = useQuery({
        queryKey: ['notifications'],
        queryFn: async () => {
            const response: ApiResponse = await axiosInstance.get('/notification');
            if (!response.success) {
                throw new Error(response.message);
            }
            return response.data;
        },

    })
    return (
        { notifications: notifications.data, isLoading, refetch }
    )
}
