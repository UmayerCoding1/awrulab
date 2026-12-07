'use client'

import { useProjectById } from "@/hooks/useProject"
import DetailsHeader from "./details-header";
import ProjectDetailsNav from "./details-nav";
import { useState } from "react";
import { useProjectStore } from "@/store/project.store";
import Summary from "./summary";
import Board from "./board";
import Docs from "./docs";
import Attachments from "./attachments";
import Api from "./api";
import Development from "./development";

export const ProjectDetailsClient = ({ id }: { id: string }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'board' | 'docs' | 'attachments' | 'api'>('board');
  const { ProjectData, isLoading } = useProjectById(id);
  const { summary,tasks } = useProjectStore();


  const tabComponentsMap = {
    summary: <Summary setActiveTab={setActiveTab} />,
    board: <Board tasks={tasks} />,
    docs: <Docs projectId={id} />,
    attachments: <Attachments />,
    api: <Api />,
    development: <Development />,
  }

  const ActiveComponent = tabComponentsMap[activeTab];

  if (isLoading) {
    return <div>Loading...2</div>
  }

  return (
    <div className="">
      <div className=" flex flex-col gap-4 px-2 border-b">
        <DetailsHeader projectName={ProjectData?.name || ''} projectId={ProjectData?.id || ''} thumbnail={ProjectData?.thumbnail || ''} client={ProjectData?.client || { id: '', name: '', email: '', avatar: '' }} />
        <ProjectDetailsNav activeTab={activeTab} setActiveTab={setActiveTab} />

      </div>
      <div className="">{ActiveComponent}</div>
    </div>
  )
}   
