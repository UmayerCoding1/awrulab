import { getLeadData } from '@/api/lead.api';
import { LeadEdit } from '@/components/dashboard/leads/edit-lead';
import { Metadata } from 'next';
import React from 'react'

type Props = {
    params: Promise<{ id: string }>;
};



export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;

    const lead = await getLeadData(id);

    if (!lead) {
        return {
            title: "Lead Not Found",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    return {
        title: `Edit ${lead.name} | Awrulab`,
        description: `Edit ${lead.name}'s lead information, contact details, company, budget and project requirements.`,
        robots: {
            index: false,
            follow: false,
        },
    };
}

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
