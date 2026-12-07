
import { getLeadData } from '@/api/lead.api';
import { LeadEdit } from '@/components/dashboard/leads/edit-lead';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const lead = await getLeadData(id);

    if (!lead) {
        return {
            title: "Lead Not Found | AwruLab",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    return {
        title: `Edit ${lead.name} | AwruLab`,
        description: `Edit ${lead.name}'s lead information, contact details, company, budget and project requirements.`,
        robots: {
            index: false,
            follow: false,
        },
    };
}

export default async function Page({ params }: Props) {
    const { id } = await params;
    const lead = await getLeadData(id);

    if (!lead) {
        notFound();
    }

    return <LeadEdit lead={lead} />;
}
