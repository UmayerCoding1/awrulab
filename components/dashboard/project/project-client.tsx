'use client'

import React, { useState } from 'react'
import { ProjectHeader } from './project-header'
import { ProjectStats } from './project-stats'
import { ProjectTable } from './project-table'
import AddProjectModal from './add-project-modal'

const ProjectClient = () => {
    const [showAddProjectModal, setShowAddProjectModal] = useState(false)

    return (
        <div className="flex-1 flex flex-col p-4 sm:p-6 w-full mx-auto space-y-6">
            <ProjectHeader onAddProject={() => setShowAddProjectModal(true)} />
            <ProjectStats />
            <ProjectTable />

            {showAddProjectModal && (
                <AddProjectModal openAddProjectModal={setShowAddProjectModal} />
            )}
        </div>
    )
}

export default ProjectClient