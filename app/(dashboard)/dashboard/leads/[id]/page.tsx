
import { getLeadData } from "@/api/lead.api";
import { LeadDetails } from "@/components/dashboard/leads/lead-details";
import axiosInstance, { ApiResponse } from "@/lib/axios";
import { getStatusBoxColor, getStatusColor, Lead } from "@/lib/lead-mock-data";
import { cn } from "@/lib/utils";
import axios from "axios";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{ id: string }>;
};


export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;

    const lead = await getLeadData(id);

    if (!lead) {
        return {
            title: "Lead Not Found",
            description: "The requested lead could not be found.",
        };
    }

    return {
        title: `${lead.name} | Lead Details`,
        description: lead.metaDescription || `View ${lead.name}'s lead details, company information, and project requirements.`,
    };
}


export default async function LeadDetailsPage({
    params
}: Props) {
    const { id } = await params;

    const leadData: Lead = await getLeadData(id);

    if (!leadData) {
        notFound();
    }

    return (
        <div className="h-full max-h-[calc(100vh-4rem)] overflow-scroll scrollbar-hide">

            <LeadDetails lead={leadData} />
        </div>
    );
}
