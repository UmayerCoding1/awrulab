import { getLeadData } from '@/api/lead.api';
import { LeadEdit } from '@/components/dashboard/leads/edit-lead';
import React from 'react'

type Props = {
    params: Promise<{ id: string }>;
};

export default async function page({ params }: Props) {
    const { id } = await params;
    const lead = await getLeadData(id);

    if (!lead) {
        return {
            title: "Lead Not Found",
            description: "The requested lead could not be found.",
        };
    }
    return (
        <>
            <LeadEdit lead={lead} />
        </>
    )
}
