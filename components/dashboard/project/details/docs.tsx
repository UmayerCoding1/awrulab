'use client'

import React from 'react'
import { Docs as ProjectDocs } from './docs/docs'

interface DocsProps {
  projectId?: string
}

const Docs = ({ projectId }: DocsProps) => {
  return <ProjectDocs projectId={projectId} />
}

export default Docs
