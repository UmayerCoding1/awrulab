'use client'

import React from 'react'
import { Attachments as ProjectAttachments } from './attachments/attachments'

interface AttachmentsProps {
  projectId?: string
}

const Attachments = ({ projectId }: AttachmentsProps) => {
  return <ProjectAttachments projectId={projectId} />
}

export default Attachments
