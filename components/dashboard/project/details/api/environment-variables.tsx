'use client'

import React, { useState } from 'react'
import { Eye, EyeOff, Lock, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import type { EnvironmentVariable } from '@/types/project-api'

interface EnvironmentVariablesProps {
  variables: EnvironmentVariable[]
  onChange: (variables: EnvironmentVariable[]) => void
}

export function EnvironmentVariables({
  variables,
  onChange,
}: EnvironmentVariablesProps) {
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set())

  const handleAdd = () => {
    onChange([
      ...variables,
      {
        id: `var-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        key: '',
        value: '',
        description: '',
        isSecret: false,
      },
    ])
  }

  const handleUpdate = (
    id: string,
    patch: Partial<EnvironmentVariable>
  ) => {
    onChange(
      variables.map((item) => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  const handleRemove = (id: string) => {
    onChange(variables.filter((item) => item.id !== id))
  }

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            Environment Variables
          </p>
          <p className="text-[11px] text-muted-foreground">
            Reference variables with{' '}
            <code className="rounded bg-neutral-100 dark:bg-neutral-800 px-1 py-0.5 font-mono text-[10px]">
              {'{{variableKey}}'}
            </code>{' '}
            in URLs, headers, body, and auth.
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
          <span>Add Variable</span>
        </Button>
      </div>

      {variables.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-6 px-4 text-center">
          <p className="text-xs text-muted-foreground">
            No custom variables yet. Built-in{' '}
            <code className="font-mono text-[11px]">{'{{baseUrl}}'}</code> and{' '}
            <code className="font-mono text-[11px]">{'{{timeout}}'}</code> are always available.
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-border divide-y divide-border/60 overflow-hidden">
          {variables.map((variable) => {
            const isRevealed = revealedIds.has(variable.id)
            return (
              <div
                key={variable.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 bg-white dark:bg-neutral-900 items-center"
              >
                <div className="sm:col-span-3">
                  <Input
                    value={variable.key}
                    onChange={(e) =>
                      handleUpdate(variable.id, { key: e.target.value })
                    }
                    placeholder="Key (e.g. accessToken)"
                    className="h-8 text-xs font-mono"
                  />
                </div>

                <div className="sm:col-span-4 relative">
                  <Input
                    type={variable.isSecret && !isRevealed ? 'password' : 'text'}
                    value={variable.value}
                    onChange={(e) =>
                      handleUpdate(variable.id, { value: e.target.value })
                    }
                    placeholder="Value"
                    className="h-8 text-xs font-mono pr-8"
                  />
                  {variable.isSecret && (
                    <button
                      type="button"
                      aria-label={isRevealed ? 'Hide secret' : 'Reveal secret'}
                      onClick={() => toggleReveal(variable.id)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      {isRevealed ? (
                        <EyeOff className="size-3.5" />
                      ) : (
                        <Eye className="size-3.5" />
                      )}
                    </button>
                  )}
                </div>

                <div className="sm:col-span-3">
                  <Input
                    value={variable.description}
                    onChange={(e) =>
                      handleUpdate(variable.id, { description: e.target.value })
                    }
                    placeholder="Description"
                    className="h-8 text-xs"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                  <label className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground cursor-pointer">
                    <Switch
                      checked={variable.isSecret}
                      onCheckedChange={(checked) =>
                        handleUpdate(variable.id, { isSecret: checked })
                      }
                    />
                    <Lock className="size-3" />
                  </label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Delete variable"
                    onClick={() => handleRemove(variable.id)}
                    className="text-muted-foreground hover:text-destructive cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
