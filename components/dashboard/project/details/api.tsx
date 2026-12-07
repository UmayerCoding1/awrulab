'use client'

import React from 'react'
import { Api as ProjectApi } from './api/api'

interface ApiProps {
  projectId?: string
}

const Api = ({ projectId }: ApiProps) => {
  return <ProjectApi projectId={projectId} />
}

export default Api
