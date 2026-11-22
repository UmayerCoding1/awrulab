import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useService() {
    const { data: ServicesData = [], isLoading, error, refetch } = useQuery({
        queryKey: ['services'],
        queryFn: async () => {
            const res: ApiResponse = await axiosInstance.get('/service')
            return res.data
        }
    })
    return {
        ServicesData,
        refetch,
        isLoading,
        error
    }
}

export  function useServiceAnalytics() {
    const { data: ServiceAnalysisData = [], isLoading, error, refetch } = useQuery({
        queryKey: ['service-analytics'],
        queryFn: async () => {
            const res: ApiResponse = await axiosInstance.get('/service/analytics')
            return res.data
        }
    })
    return {
        ServiceAnalysisData,
        refetch,
        isLoading,
        error
    }
}
export  function useServiceCategory() {
    const { data: ServiceCategoryData = [], isLoading, error, refetch } = useQuery({
        queryKey: ['service-category'],
        queryFn: async () => {
            const res: ApiResponse = await axiosInstance.get('/service/category')
            return res.data
        }
    })
    return {
        ServiceCategoryData,
        refetch,
        isLoading,
        error
    }
}





// <td colSpan={7} className='py-4 text-center'>
//               Loading...
//             </td>