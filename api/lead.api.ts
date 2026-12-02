
import { cookies } from "next/headers";
import axiosInstance, { ApiResponse } from "@/lib/axios";

export async function getLeadData(id: string) {
    const cookieStore = await cookies();

    const cookieHeader = cookieStore
        .getAll()
        .map(({ name, value }) => `${name}=${value}`)
        .join("; ");

    const res: ApiResponse = await axiosInstance.get(
        `/leads/${id}`,
        {
            headers: {
                Cookie: cookieHeader,
            },
        }
    );

    if (!res.success) {
        throw new Error(res.message);
    }

    return res.data;
}
