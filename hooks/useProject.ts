import axiosInstance, { ApiResponse } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'

export default function useProject() {

    const { data: ProjectData, isLoading, refetch: projectRefetch } = useQuery({
        queryKey: ['projects'],
        queryFn: async () => {
            const response: ApiResponse = await axiosInstance.get('/project');
            return response.data
        }
    })
    return { ProjectData, isLoading, projectRefetch }
}


export function useProjectById(id: string) {
    const { data: ProjectData, isLoading, refetch: projectRefetch } = useQuery({
        queryKey: ['project', id],
        queryFn: async () => {
            const response: ApiResponse = await axiosInstance.get(`/project/${id}`);
            return response.data
        }
    })
    return { ProjectData, isLoading, projectRefetch }
}


export function usePinProject() {
    const { data: PinProjectData, isLoading, refetch: pinProjectRefetch } = useQuery({
        queryKey: ['project-pin'],
        queryFn: async () => {
            const response: ApiResponse = await axiosInstance.get(`/project/pin`);
            return response.data
        },
        staleTime: 10 * 60 * 1000,
        gcTime: 15 * 60 * 1000,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    })
    return { PinProjectData, isLoading, pinProjectRefetch }
}


