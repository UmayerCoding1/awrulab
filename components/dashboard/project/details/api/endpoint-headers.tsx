'use client'

import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import type { ApiKeyValueRow } from '@/types/project-api'

interface EndpointHeadersProps {
  headers: ApiKeyValueRow[]
  onChange: (headers: ApiKeyValueRow[]) => void
}

export function EndpointHeaders({ headers, onChange }: EndpointHeadersProps) {
  const handleAdd = () => {
    onChange([
      ...headers,
      {
        id: `hdr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        key: '',
        value: '',
        description: '',
        enabled: true,
      },
    ])
  }

  const handleUpdate = (id: string, patch: Partial<ApiKeyValueRow>) => {
    onChange(
      headers.map((item) => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  const handleRemove = (id: string) => {
    onChange(headers.filter((item) => item.id !== id))
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            Request Headers
          </p>
          <p className="text-[11px] text-muted-foreground">
            Merged with the active environment default headers.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={handleAdd}
          className="cursor-pointer"
        >
          <Plus className="size-3" />
          <span>Add Header</span>
        </Button>
      </div>

      {headers.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-6 px-4 text-center text-xs text-muted-foreground">
          No endpoint-specific headers configured.
        </div>
      ) : (
        <div className="rounded-lg border border-border divide-y divide-border/60 overflow-hidden">
          {headers.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 items-center bg-white dark:bg-neutral-900"
            >
              <div className="sm:col-span-1 flex items-center">
                <Switch
                  checked={row.enabled}
                  onCheckedChange={(checked) =>
                    handleUpdate(row.id, { enabled: checked })
                  }
                />
              </div>
              <div className="sm:col-span-3">
                <Input
                  value={row.key}
                  onChange={(e) =>
                    handleUpdate(row.id, { key: e.target.value })
                  }
                  placeholder="Key"
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="sm:col-span-4">
                <Input
                  value={row.value}
                  onChange={(e) =>
                    handleUpdate(row.id, { value: e.target.value })
                  }
                  placeholder="Value or {{var}}"
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="sm:col-span-3">
                <Input
                  value={row.description}
                  onChange={(e) =>
                    handleUpdate(row.id, { description: e.target.value })
                  }
                  placeholder="Description"
                  className="h-8 text-xs"
                />
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleRemove(row.id)}
                  className="text-muted-foreground hover:text-destructive cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
