'use client'

import { useProjectById } from "@/hooks/useProject"
import DetailsHeader from "./details-header";

export const ProjectDetailsClient = ({ id }: { id: string }) => {
    const { ProjectData , isLoading} = useProjectById(id);

    if(isLoading) {
        return <div>Loading...2</div>
    }
    
  return (
    <div className="p-3">
        <DetailsHeader projectName={ProjectData?.name || ''} projectId={ProjectData?.id || ''} thumbnail={ProjectData?.thumbnail || ''} />
    </div> 
  )
}   
