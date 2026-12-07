'use client'

import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { ApiEndpointExample } from '@/types/project-api'

interface EndpointExamplesProps {
  examples: ApiEndpointExample[]
  onChange: (examples: ApiEndpointExample[]) => void
}

export function EndpointExamples({
  examples,
  onChange,
}: EndpointExamplesProps) {
  const handleAdd = () => {
    onChange([
      ...examples,
      {
        id: `ex-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: 'New Example',
        description: '',
        requestHeaders: 'Content-Type: application/json',
        requestBody: '{}',
        statusCode: 200,
        responseBody: '{\n  "success": true\n}',
      },
    ])
  }

  const handleUpdate = (id: string, patch: Partial<ApiEndpointExample>) => {
    onChange(
      examples.map((item) => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            Saved Examples
          </p>
          <p className="text-[11px] text-muted-foreground">
            Store concrete request and response snapshots for team reference.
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
          <span>Add Example</span>
        </Button>
      </div>

      {examples.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-6 px-4 text-center text-xs text-muted-foreground">
          No saved request/response examples yet.
        </div>
      ) : (
        <div className="space-y-3">
          {examples.map((example) => (
            <div
              key={example.id}
              className="rounded-xl border border-border bg-white dark:bg-neutral-900 p-3 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-1 items-center gap-2">
                  <Input
                    value={example.title}
                    onChange={(e) =>
                      handleUpdate(example.id, { title: e.target.value })
                    }
                    placeholder="Example title"
                    className="h-8 text-xs font-medium"
                  />
                  <Input
                    type="number"
                    value={example.statusCode}
                    onChange={(e) =>
                      handleUpdate(example.id, {
                        statusCode: Number(e.target.value) || 200,
                      })
                    }
                    className="h-8 w-20 text-xs font-mono"
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() =>
                    onChange(examples.filter((item) => item.id !== example.id))
                  }
                  className="text-muted-foreground hover:text-destructive cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>

              <Input
                value={example.description}
                onChange={(e) =>
                  handleUpdate(example.id, { description: e.target.value })
                }
                placeholder="Scenario notes..."
                className="h-8 text-xs"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Request Body
                  </span>
                  <Textarea
                    rows={5}
                    value={example.requestBody}
                    onChange={(e) =>
                      handleUpdate(example.id, { requestBody: e.target.value })
                    }
                    className="font-mono text-xs bg-neutral-50/70 dark:bg-neutral-950"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Response Body
                  </span>
                  <Textarea
                    rows={5}
                    value={example.responseBody}
                    onChange={(e) =>
                      handleUpdate(example.id, { responseBody: e.target.value })
                    }
                    className="font-mono text-xs bg-neutral-50/70 dark:bg-neutral-950"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
