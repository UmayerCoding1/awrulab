import { SearchBy } from '@/components/dashboard/leads/lead-search'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'

interface ILeadSearch {
    search?: string;
    searchBy?: SearchBy[];
    statuses?: string[];
    priorities?: string[];
    sources?: string[];
    owners?: string[];
    countries?: string[];
    industries?: string[];
    tags?: string[];
    dateAdded?: string;
    lastContacted?: string;
    followUp?: string;
    dateFrom?: string;
    dateTo?: string;
}

export default function useLeads() {
    const [filters, setFilters] = useState<ILeadSearch>({
        search: '',
        searchBy: ['all'],
        statuses: [],
        priorities: [],
        sources: [],
        owners: [],
        countries: [],
        industries: [],
        tags: [],
        dateAdded: '',
        lastContacted: '',
        followUp: '',
        dateFrom: '',
        dateTo: '',
    });

    console.log(filters);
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