import { ProjectDetailsClient } from "@/components/dashboard/project/details/project-details-client";


export default async function page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if(!id) {
        return <div>Project not found</div>;
    }
    
    return (
        <ProjectDetailsClient id={id}/>
    )
}