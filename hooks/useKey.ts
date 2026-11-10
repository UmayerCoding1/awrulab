

import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useKey() {
    const { data: KeyData = [], isLoading, refetch } = useQuery({
        queryKey: ['key'],
        queryFn: async () => {
            const res: ApiResponse = await axiosInstance.get(`/key`);
            return res.data;
        }
    })
    return { KeyData, isLoading, refetch }
}
