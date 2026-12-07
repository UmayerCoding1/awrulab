'use client'

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ProjectHeader } from './project-header'
import { ProjectStats } from './project-stats'
import { ProjectTable } from './project-table'
import AddProjectModal from './add-project-modal'

const ProjectClient = () => {
  const [showAddProjectModal, setShowAddProjectModal] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex flex-col p-4 sm:p-6 w-full mx-auto space-y-6"
    >
      <ProjectHeader onAddProject={() => setShowAddProjectModal(true)} />
      <ProjectStats />
      <ProjectTable />

      <AnimatePresence>
        {showAddProjectModal && (
          <AddProjectModal openAddProjectModal={setShowAddProjectModal} />
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default ProjectClient
