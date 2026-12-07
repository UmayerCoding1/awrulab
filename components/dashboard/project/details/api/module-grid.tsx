'use client'

import React from 'react'
import { Layers, Plus, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ModuleCard } from './module-card'
import type { ApiEndpoint, ApiModule } from '@/types/project-api'

interface ModuleGridProps {
  modules: ApiModule[]
  endpoints: ApiEndpoint[]
  searchQuery: string
  onSearchChange: (value: string) => void
  onSelectModule: (module: ApiModule) => void
  onCreateModule: () => void
  onEditModule: (module: ApiModule) => void
  onDuplicateModule: (module: ApiModule) => void
  onDeleteModule: (module: ApiModule) => void
  onReorderModule: (moduleId: string, direction: 'up' | 'down') => void
}

export function ModuleGrid({
  modules,
  endpoints,
  searchQuery,
  onSearchChange,
  onSelectModule,
  onCreateModule,
  onEditModule,
  onDuplicateModule,
  onDeleteModule,
  onReorderModule,
}: ModuleGridProps) {
  const query = searchQuery.trim().toLowerCase()
  const filteredModules = query
    ? modules.filter(
        (mod) =>
          mod.name.toLowerCase().includes(query) ||
          mod.description.toLowerCase().includes(query)
      )
    : modules

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-xs">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-neutral-900 dark:text-neutral-100">
            API Collections
          </span>
          <span>·</span>
          <span className="tabular-nums">
            {modules.length} {modules.length === 1 ? 'module' : 'modules'}
          </span>
          <span>·</span>
          <span className="tabular-nums">
            {endpoints.length} {endpoints.length === 1 ? 'endpoint' : 'endpoints'}
          </span>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search modules..."
            className="h-8 pl-8 pr-7 text-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredModules.length === 0 ? (
        <Card className="border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
          <CardContent className="flex flex-col items-center justify-center text-center py-14 px-4">
            <div className="w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-3 ring-1 ring-blue-200/70 dark:ring-blue-800/60">
              <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {query ? 'No matching modules' : 'No API modules yet'}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground max-w-72">
              {query
                ? 'Try searching with a different keyword or clear the filter.'
                : 'Group your endpoints into logical modules such as Authentication, Users, or Projects.'}
            </p>
            {query ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onSearchChange('')}
                className="mt-4 cursor-pointer"
              >
                Clear Search
              </Button>
            ) : (
              <Button
                type="button"
                size="sm"
                onClick={onCreateModule}
                className="mt-4 cursor-pointer"
              >
                <Plus className="size-3.5" />
                <span>Create Module</span>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredModules.map((mod, index) => {
            const count = endpoints.filter(
              (ep) => ep.moduleId === mod.id
            ).length
            return (
              <ModuleCard
                key={mod.id}
                module={mod}
                endpointCount={count}
                isFirst={index === 0 || Boolean(query)}
                isLast={index === filteredModules.length - 1 || Boolean(query)}
                onSelect={onSelectModule}
                onEdit={onEditModule}
                onDuplicate={onDuplicateModule}
                onDelete={onDeleteModule}
                onMoveUp={(item) => onReorderModule(item.id, 'up')}
                onMoveDown={(item) => onReorderModule(item.id, 'down')}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
