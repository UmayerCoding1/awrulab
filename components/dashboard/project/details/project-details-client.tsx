'use client'

import { useProjectById } from "@/hooks/useProject"
import DetailsHeader from "./details-header";
import ProjectDetailsNav from "./details-nav";
import { useState } from "react";
import { useProjectStore } from "@/store/project.store";

export const ProjectDetailsClient = ({ id }: { id: string }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'board' | 'docs' | 'attachments' | 'api'>('summary');
  const { ProjectData, isLoading } = useProjectById(id);
  const {summary} = useProjectStore();

  if (isLoading) {
    return <div>Loading...2</div>
  }
console.log(summary)
  return (
    <div className="">
      <div className=" flex flex-col gap-4">
        <DetailsHeader projectName={ProjectData?.name || ''} projectId={ProjectData?.id || ''} thumbnail={ProjectData?.thumbnail || ''} />
        <ProjectDetailsNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  )
}   
