'use client'

import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { ApiResponseDefinition } from '@/types/project-api'
import { cn } from '@/lib/utils'

interface EndpointResponsesProps {
  responses: ApiResponseDefinition[]
  onChange: (responses: ApiResponseDefinition[]) => void
}

function getStatusBadgeClass(code: number): string {
  if (code >= 200 && code < 300) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800/60'
  }
  if (code >= 400 && code < 500) {
    return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800/60'
  }
  if (code >= 500) {
    return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-400 dark:border-rose-800/60'
  }
  return 'bg-neutral-100 text-neutral-700 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700'
}

export function EndpointResponses({
  responses,
  onChange,
}: EndpointResponsesProps) {
  const handleAdd = () => {
    onChange([
      ...responses,
      {
        id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        statusCode: 200,
        statusText: 'OK',
        description: '',
        contentType: 'application/json',
        exampleJson: '{\n  "success": true\n}',
      },
    ])
  }

  const handleUpdate = (
    id: string,
    patch: Partial<ApiResponseDefinition>
  ) => {
    onChange(
      responses.map((item) => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            Response Definitions
          </p>
          <p className="text-[11px] text-muted-foreground">
            Document expected HTTP status codes and response payloads.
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
          <span>Add Response</span>
        </Button>
      </div>

      {responses.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-6 px-4 text-center text-xs text-muted-foreground">
          No response schemas documented yet.
        </div>
      ) : (
        <div className="space-y-3">
          {responses.map((res) => (
            <div
              key={res.id}
              className="rounded-xl border border-border bg-white dark:bg-neutral-900 p-3 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-bold tabular-nums',
                      getStatusBadgeClass(res.statusCode)
                    )}
                  >
                    {res.statusCode}
                  </span>
                  <Input
                    type="number"
                    value={res.statusCode}
                    onChange={(e) =>
                      handleUpdate(res.id, {
                        statusCode: Number(e.target.value) || 200,
                      })
                    }
                    className="h-7 w-20 text-xs font-mono"
                  />
                  <Input
                    value={res.statusText}
                    onChange={(e) =>
                      handleUpdate(res.id, { statusText: e.target.value })
                    }
                    placeholder="OK"
                    className="h-7 w-28 text-xs"
                  />
                  <Input
                    value={res.contentType}
                    onChange={(e) =>
                      handleUpdate(res.id, { contentType: e.target.value })
                    }
                    placeholder="application/json"
                    className="h-7 w-36 text-xs font-mono"
                  />
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() =>
                    onChange(responses.filter((item) => item.id !== res.id))
                  }
                  className="text-muted-foreground hover:text-destructive cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>

              <Input
                value={res.description}
                onChange={(e) =>
                  handleUpdate(res.id, { description: e.target.value })
                }
                placeholder="When is this response returned?"
                className="h-8 text-xs"
              />

              <Textarea
                rows={5}
                value={res.exampleJson}
                onChange={(e) =>
                  handleUpdate(res.id, { exampleJson: e.target.value })
                }
                placeholder='{\n  "success": true\n}'
                className="font-mono text-xs bg-neutral-50/70 dark:bg-neutral-950"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
