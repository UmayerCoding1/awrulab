import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useLeads() {
    const {data : leads= [], isLoading, error,refetch} = useQuery({
        queryKey: ['leads'],
        queryFn:async () => {
            const res:ApiResponse = await axiosInstance.get('/leads');
           if(res.success){
            console.log(res.data);
            return res.data;
           }
           throw new Error(res.message);
        }
    })
  return {leads, isLoading, error, refetch}
}
