'use client'

import React from 'react'
import { EndpointSidebar } from './endpoint-sidebar'
import { EndpointDetails } from './endpoint-details'
import type {
  ApiEndpoint,
  ApiEnvironment,
  ApiModule,
} from '@/types/project-api'

interface ModuleWorkspaceProps {
  module: ApiModule
  endpoints: ApiEndpoint[]
  selectedEndpoint: ApiEndpoint | null
  environments: ApiEnvironment[]
  activeEnvironment: ApiEnvironment | null
  endpointSearch: string
  onEndpointSearchChange: (value: string) => void
  onSelectEnvironment: (environmentId: string) => void
  onSelectEndpoint: (endpoint: ApiEndpoint) => void
  onAddEndpoint: () => void
  onEditEndpoint: (endpoint: ApiEndpoint) => void
  onDuplicateEndpoint: (endpoint: ApiEndpoint) => void
  onDeleteEndpoint: (endpoint: ApiEndpoint) => void
  onReorderEndpoint: (endpointId: string, direction: 'up' | 'down') => void
  onUpdateEndpoint: (patch: Partial<ApiEndpoint>) => void
}

export function ModuleWorkspace({
  module,
  endpoints,
  selectedEndpoint,
  environments,
  activeEnvironment,
  endpointSearch,
  onEndpointSearchChange,
  onSelectEnvironment,
  onSelectEndpoint,
  onAddEndpoint,
  onEditEndpoint,
  onDuplicateEndpoint,
  onDeleteEndpoint,
  onReorderEndpoint,
  onUpdateEndpoint,
}: ModuleWorkspaceProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div className="lg:col-span-4 xl:col-span-3 min-w-0">
        <EndpointSidebar
          module={module}
          endpoints={endpoints}
          selectedEndpointId={selectedEndpoint?.id ?? null}
          searchQuery={endpointSearch}
          onSearchChange={onEndpointSearchChange}
          onSelectEndpoint={onSelectEndpoint}
          onAddEndpoint={onAddEndpoint}
          onEditEndpoint={onEditEndpoint}
          onDuplicateEndpoint={onDuplicateEndpoint}
          onDeleteEndpoint={onDeleteEndpoint}
          onReorderEndpoint={onReorderEndpoint}
        />
      </div>

      <div className="lg:col-span-8 xl:col-span-9 min-w-0">
        <EndpointDetails
          endpoint={selectedEndpoint}
          environments={environments}
          activeEnvironment={activeEnvironment}
          onSelectEnvironment={onSelectEnvironment}
          onUpdateEndpoint={onUpdateEndpoint}
          onEditEndpoint={onEditEndpoint}
          onDeleteEndpoint={onDeleteEndpoint}
          onAddEndpoint={onAddEndpoint}
        />
      </div>
    </div>
  )
}
