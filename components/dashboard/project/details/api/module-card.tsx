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
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ModuleIconBadge } from './api-icons'
import type { ApiModule } from '@/types/project-api'

interface ModuleCardProps {
  module: ApiModule
  endpointCount: number
  isFirst: boolean
  isLast: boolean
  onSelect: (module: ApiModule) => void
  onEdit: (module: ApiModule) => void
  onDuplicate: (module: ApiModule) => void
  onDelete: (module: ApiModule) => void
  onMoveUp: (module: ApiModule) => void
  onMoveDown: (module: ApiModule) => void
}

export function ModuleCard({
  module,
  endpointCount,
  isFirst,
  isLast,
  onSelect,
  onEdit,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
}: ModuleCardProps) {
  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onSelect(module)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(module)
        }
      }}
      className="group cursor-pointer border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0 transition-all hover:border-blue-300 dark:hover:border-blue-700/70 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <CardContent className="p-4 gap-3 flex-1 justify-between">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <ModuleIconBadge icon={module.icon} color={module.color} />

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Actions for ${module.name}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-muted-foreground hover:text-foreground cursor-pointer"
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
                  onClick={() => onEdit(module)}
                  className="cursor-pointer"
                >
                  <Pencil className="size-3.5" />
                  <span>Edit Module</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDuplicate(module)}
                  className="cursor-pointer"
                >
                  <Copy className="size-3.5" />
                  <span>Duplicate</span>
                </DropdownMenuItem>
                {!isFirst && (
                  <DropdownMenuItem
                    onClick={() => onMoveUp(module)}
                    className="cursor-pointer"
                  >
                    <ArrowUp className="size-3.5" />
                    <span>Move Earlier</span>
                  </DropdownMenuItem>
                )}
                {!isLast && (
                  <DropdownMenuItem
                    onClick={() => onMoveDown(module)}
                    className="cursor-pointer"
                  >
                    <ArrowDown className="size-3.5" />
                    <span>Move Later</span>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => onDelete(module)}
                  className="cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                  <span>Delete</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
              {module.name}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed min-h-9">
              {module.description || 'No description provided for this module.'}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-border/50 text-xs">
          <span className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-[11px] font-medium tabular-nums text-neutral-700 dark:text-neutral-300">
            {endpointCount} {endpointCount === 1 ? 'endpoint' : 'endpoints'}
          </span>
          <span className="text-[11px] font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Open workspace →
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
