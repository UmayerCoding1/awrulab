'use client'

import React from 'react'
import {
  ArrowDown,
  ArrowUp,
  Copy,
  MoreVertical,
  Pencil,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { METHOD_BADGE_CLASSES } from '@/lib/project-api-utils'
import type { ApiEndpoint } from '@/types/project-api'
import { cn } from '@/lib/utils'

interface EndpointListItemProps {
  endpoint: ApiEndpoint
  isSelected: boolean
  isFirst: boolean
  isLast: boolean
  onSelect: (endpoint: ApiEndpoint) => void
  onEdit: (endpoint: ApiEndpoint) => void
  onDuplicate: (endpoint: ApiEndpoint) => void
  onDelete: (endpoint: ApiEndpoint) => void
  onMoveUp: (endpoint: ApiEndpoint) => void
  onMoveDown: (endpoint: ApiEndpoint) => void
}

export function EndpointListItem({
  endpoint,
  isSelected,
  isFirst,
  isLast,
  onSelect,
  onEdit,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
}: EndpointListItemProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(endpoint)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(endpoint)
        }
      }}
      className={cn(
        'group flex items-start justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer',
        isSelected
          ? 'border-blue-200 bg-blue-50/70 dark:border-blue-800/70 dark:bg-blue-950/30'
          : 'border-transparent hover:bg-neutral-100/80 dark:hover:bg-neutral-800/50'
      )}
    >
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10px] font-bold tracking-tight',
              METHOD_BADGE_CLASSES[endpoint.method]
            )}
          >
            {endpoint.method}
          </span>
          <span className="truncate text-xs font-medium text-neutral-900 dark:text-neutral-100">
            {endpoint.name}
          </span>
        </div>
        <p className="truncate font-mono text-[11px] text-muted-foreground pl-0.5">
          {endpoint.path}
        </p>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={`Actions for ${endpoint.name}`}
              onClick={(e) => e.stopPropagation()}
              className="opacity-70 group-hover:opacity-100 shrink-0 text-muted-foreground hover:text-foreground cursor-pointer"
            />
          }
        >
          <MoreVertical className="size-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-44"
          onClick={(e) => e.stopPropagation()}
        >
          <DropdownMenuItem
            onClick={() => onEdit(endpoint)}
            className="cursor-pointer"
          >
            <Pencil className="size-3.5" />
            <span>Edit Endpoint</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onDuplicate(endpoint)}
            className="cursor-pointer"
          >
            <Copy className="size-3.5" />
            <span>Duplicate</span>
          </DropdownMenuItem>
          {!isFirst && (
            <DropdownMenuItem
              onClick={() => onMoveUp(endpoint)}
              className="cursor-pointer"
            >
              <ArrowUp className="size-3.5" />
              <span>Move Up</span>
            </DropdownMenuItem>
          )}
          {!isLast && (
            <DropdownMenuItem
              onClick={() => onMoveDown(endpoint)}
              className="cursor-pointer"
            >
              <ArrowDown className="size-3.5" />
              <span>Move Down</span>
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => onDelete(endpoint)}
            className="cursor-pointer"
          >
            <Trash2 className="size-3.5" />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
