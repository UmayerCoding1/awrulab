
import { LeadDetails } from "@/components/dashboard/leads/lead-details";
import axiosInstance, { ApiResponse } from "@/lib/axios";
import { getStatusBoxColor, getStatusColor, Lead } from "@/lib/lead-mock-data";
import { cn } from "@/lib/utils";
import axios from "axios";
import { notFound } from "next/navigation";



const getLeadData = async (id: string) => {
    try {
        console.log(process.env.BACKEND_URL);
        const res = await fetch(`${process.env.BACKEND_URL}/leads/${id}`);

        if (!res.ok) {

            throw new Error(`Failed to fetch lead: ${res.status}`);
        }

        const data = await res.json();

        return data.data;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 404) {
                return null;
            }

            console.error("Lead API Error:", error.response?.data);
        }

        throw error;
    }
};



export default async function LeadDetailsPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;

    const leadData: Lead = await getLeadData(id);

    if (!leadData) {
        notFound();
    }

    return (
        <div className="h-full max-h-[calc(100vh-4rem)] overflow-scroll scrollbar-hide">
            
            <LeadDetails lead={leadData}/>
        </div>
    );
}
