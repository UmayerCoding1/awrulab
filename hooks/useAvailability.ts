import React from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import axiosInstance from '@/lib/axios'

export default function useAvailability() {
    const { data: availabilitySettings, isPending } = useQuery({
        queryKey: ['availability'],
        queryFn: async () => {
            const { data } = await axiosInstance.get(`/availability/get-availability-setting`);
            return data;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    })
    return { availabilitySettings, isPending }
}

export function useWeeklySchedule() {
    const { data, isPending, error, refetch } = useQuery({
        queryKey: ["availability", "weekly-schedule"],
        queryFn: async () => {
            const { data } = await axiosInstance.get(
                "/availability/get-weekly-schedule"
            );

            return data;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });

    return { weeklySchedule: data?.weeklySchedule, dateOverrides: data?.dateOverrides, isPending, error, refetch }
}
