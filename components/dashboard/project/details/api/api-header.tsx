'use client'

import React from 'react'
import { ArrowLeft, ChevronRight, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EnvironmentSelector } from './environment-selector'
import type {
  ApiEndpoint,
  ApiEnvironment,
  ApiModule,
} from '@/types/project-api'

interface ApiHeaderProps {
  environments: ApiEnvironment[]
  activeEnvironment: ApiEnvironment | null
  selectedModule: ApiModule | null
  selectedEndpoint: ApiEndpoint | null
  onBackToModules: () => void
  onSelectEnvironment: (environmentId: string) => void
  onCreateEnvironment: () => void
  onEditEnvironment: (environment: ApiEnvironment) => void
  onDuplicateEnvironment: (environment: ApiEnvironment) => void
  onDeleteEnvironment: (environment: ApiEnvironment) => void
  onCreateModule: () => void
}

export function ApiHeader({
  environments,
  activeEnvironment,
  selectedModule,
  selectedEndpoint,
  onBackToModules,
  onSelectEnvironment,
  onCreateEnvironment,
  onEditEnvironment,
  onDuplicateEnvironment,
  onDeleteEnvironment,
  onCreateModule,
}: ApiHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div className="space-y-1">
        <nav
          aria-label="API navigation"
          className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground"
        >
          <span>Project</span>
          <ChevronRight className="size-3.5" />
          <button
            type="button"
            onClick={onBackToModules}
            className={
              selectedModule
                ? 'hover:text-foreground transition-colors cursor-pointer'
                : 'font-semibold text-neutral-900 dark:text-neutral-100 cursor-default'
            }
          >
            API
          </button>
          {selectedModule && (
            <>
              <ChevronRight className="size-3.5" />
              <span
                className={
                  selectedEndpoint
                    ? 'text-muted-foreground'
                    : 'font-semibold text-neutral-900 dark:text-neutral-100'
                }
              >
                {selectedModule.name}
              </span>
            </>
          )}
          {selectedEndpoint && (
            <>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {selectedEndpoint.name}
              </span>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {selectedModule && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Back to modules"
              onClick={onBackToModules}
              className="cursor-pointer"
            >
              <ArrowLeft className="size-4" />
            </Button>
          )}
          <h2 className="text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            {selectedModule ? selectedModule.name : 'API Workspace'}
          </h2>
          {activeEnvironment && (
            <span className="hidden sm:inline-flex items-center rounded-md border border-border bg-neutral-50 dark:bg-neutral-800/60 px-2 py-0.5 text-[11px] font-mono text-muted-foreground truncate max-w-64">
              {activeEnvironment.baseUrl}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {environments.length > 0 && (
          <EnvironmentSelector
            environments={environments}
            activeEnvironment={activeEnvironment}
            onSelect={onSelectEnvironment}
            onCreate={onCreateEnvironment}
            onEdit={onEditEnvironment}
            onDuplicate={onDuplicateEnvironment}
            onDelete={onDeleteEnvironment}
          />
        )}

        {!selectedModule && environments.length > 0 && (
          <Button
            type="button"
            size="sm"
            onClick={onCreateModule}
            className="h-8 cursor-pointer"
          >
            <Plus className="size-3.5" />
            <span>Create Module</span>
          </Button>
        )}
      </div>
    </div>
  )
}
