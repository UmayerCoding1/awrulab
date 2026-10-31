import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export default function useBooking() {
    const { data: bookings = [], isPending, isError, error, refetch } = useQuery({
        queryKey: ['booking'],
        queryFn: async () => {
            const res = await axiosInstance.get(`/booking`);
            console.log('raw data: ', res.data.bookings)
            return res.data.bookings;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });



    return { bookings, isPending, isError, error, refetch };
}