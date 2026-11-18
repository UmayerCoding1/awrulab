import { SearchBy } from '@/components/dashboard/leads/lead-search'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'

interface ILeadSearch {
    search: string
    searchBy: SearchBy[]
}

export default function useLeads() {
    const [filters, setFilters] = useState<ILeadSearch>({
        search: '',
        searchBy: ['all'],
    })

    const {
        data: leads = [],
        isLoading,
        isFetching,
        error,
        refetch
    } = useQuery({
        queryKey: ['leads', filters],

        queryFn: async () => {
            const res: ApiResponse = await axiosInstance.get('/leads', {
                params: filters,
                paramsSerializer: {
                    indexes: false,
                },
            })

            if (!res.success) {
                throw new Error(res.message)
            }

            return res.data
        },

        placeholderData: (previousData) => previousData,
    })

    const onSearch = React.useCallback((data: ILeadSearch) => {
        setFilters(data)
    }, [])

    return {
        leads,
        isLoading,
        isFetching,
        error,
        refetch,
        onSearch
    }
}