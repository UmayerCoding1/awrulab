'use client'

import React from 'react'
import {
  Check,
  ChevronDown,
  Copy,
  Globe,
  Pencil,
  Plus,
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
import type { ApiEnvironment } from '@/types/project-api'

interface EnvironmentSelectorProps {
  environments: ApiEnvironment[]
  activeEnvironment: ApiEnvironment | null
  onSelect: (environmentId: string) => void
  onCreate: () => void
  onEdit: (environment: ApiEnvironment) => void
  onDuplicate: (environment: ApiEnvironment) => void
  onDelete: (environment: ApiEnvironment) => void
}

export function EnvironmentSelector({
  environments,
  activeEnvironment,
  onSelect,
  onCreate,
  onEdit,
  onDuplicate,
  onDelete,
}: EnvironmentSelectorProps) {
  return (
    <div className="flex items-center gap-1.5">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 gap-2 text-xs cursor-pointer"
            />
          }
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="font-medium truncate max-w-36">
            {activeEnvironment?.name ?? 'Select Environment'}
          </span>
          <ChevronDown className="size-3.5 text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          {environments.map((env) => {
            const isActive = env.id === activeEnvironment?.id
            return (
              <DropdownMenuItem
                key={env.id}
                onClick={() => onSelect(env.id)}
                className="flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Globe className="size-3.5 text-muted-foreground shrink-0" />
                    <span className="truncate font-medium text-xs">
                      {env.name}
                    </span>
                  </div>
                  <p className="truncate text-[10px] font-mono text-muted-foreground pl-5">
                    {env.baseUrl}
                  </p>
                </div>
                {isActive && <Check className="size-3.5 text-primary shrink-0" />}
              </DropdownMenuItem>
            )
          })}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onCreate} className="cursor-pointer">
            <Plus className="size-3.5" />
            <span>New Environment</span>
          </DropdownMenuItem>
          {activeEnvironment && (
            <>
              <DropdownMenuItem
                onClick={() => onEdit(activeEnvironment)}
                className="cursor-pointer"
              >
                <Pencil className="size-3.5" />
                <span>Edit Active Environment</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDuplicate(activeEnvironment)}
                className="cursor-pointer"
              >
                <Copy className="size-3.5" />
                <span>Duplicate Active</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => onDelete(activeEnvironment)}
                className="cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                <span>Delete Active</span>
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
