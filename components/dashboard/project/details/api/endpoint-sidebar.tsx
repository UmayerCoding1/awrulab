'use client'

import React from 'react'
import { Plus, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { EndpointListItem } from './endpoint-list-item'
import { ModuleIconBadge } from './api-icons'
import type { ApiEndpoint, ApiModule } from '@/types/project-api'

interface EndpointSidebarProps {
  module: ApiModule
  endpoints: ApiEndpoint[]
  selectedEndpointId: string | null
  searchQuery: string
  onSearchChange: (value: string) => void
  onSelectEndpoint: (endpoint: ApiEndpoint) => void
  onAddEndpoint: () => void
  onEditEndpoint: (endpoint: ApiEndpoint) => void
  onDuplicateEndpoint: (endpoint: ApiEndpoint) => void
  onDeleteEndpoint: (endpoint: ApiEndpoint) => void
  onReorderEndpoint: (endpointId: string, direction: 'up' | 'down') => void
}

export function EndpointSidebar({
  module,
  endpoints,
  selectedEndpointId,
  searchQuery,
  onSearchChange,
  onSelectEndpoint,
  onAddEndpoint,
  onEditEndpoint,
  onDuplicateEndpoint,
  onDeleteEndpoint,
  onReorderEndpoint,
}: EndpointSidebarProps) {
  const query = searchQuery.trim().toLowerCase()
  const filtered = query
    ? endpoints.filter(
        (ep) =>
          ep.name.toLowerCase().includes(query) ||
          ep.path.toLowerCase().includes(query) ||
          ep.method.toLowerCase().includes(query)
      )
    : endpoints

  return (
    <aside className="flex flex-col rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
      <div className="p-3.5 border-b border-border/60 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ModuleIconBadge
              icon={module.icon}
              color={module.color}
              size="sm"
            />
            <div className="min-w-0">
              <h3 className="truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                {module.name}
              </h3>
              <p className="text-[11px] text-muted-foreground tabular-nums">
                {endpoints.length}{' '}
                {endpoints.length === 1 ? 'endpoint' : 'endpoints'}
              </p>
            </div>
          </div>

          <Button
            type="button"
            size="xs"
            onClick={onAddEndpoint}
            className="cursor-pointer shrink-0"
          >
            <Plus className="size-3" />
            <span>Add</span>
          </Button>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search endpoints..."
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

      <ScrollArea className="h-[calc(100vh-22rem)] min-h-72">
        <div className="p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 px-3 text-center space-y-2">
              <p className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
                {query ? 'No matching endpoints' : 'No endpoints yet'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {query
                  ? 'Clear search to view all endpoints.'
                  : 'Create your first endpoint in this module.'}
              </p>
              {!query && (
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={onAddEndpoint}
                  className="mt-1 cursor-pointer"
                >
                  <Plus className="size-3" />
                  <span>Add Endpoint</span>
                </Button>
              )}
            </div>
          ) : (
            filtered.map((endpoint, index) => (
              <EndpointListItem
                key={endpoint.id}
                endpoint={endpoint}
                isSelected={endpoint.id === selectedEndpointId}
                isFirst={index === 0 || Boolean(query)}
                isLast={index === filtered.length - 1 || Boolean(query)}
                onSelect={onSelectEndpoint}
                onEdit={onEditEndpoint}
                onDuplicate={onDuplicateEndpoint}
                onDelete={onDeleteEndpoint}
                onMoveUp={(item) => onReorderEndpoint(item.id, 'up')}
                onMoveDown={(item) => onReorderEndpoint(item.id, 'down')}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </aside>
  )
}
