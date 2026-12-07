'use client'

import React, { useState } from 'react'
import { Braces, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import type { ApiRequestBodyConfig, RequestBodyType } from '@/types/project-api'
import { cn } from '@/lib/utils'

interface EndpointBodyProps {
  body: ApiRequestBodyConfig
  onChange: (body: ApiRequestBodyConfig) => void
}

const BODY_TYPES: { value: RequestBodyType; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'json', label: 'JSON' },
  { value: 'form_data', label: 'Form Data' },
  { value: 'url_encoded', label: 'URL Encoded' },
  { value: 'raw', label: 'Raw Text' },
]

export function EndpointBody({ body, onChange }: EndpointBodyProps) {
  const [jsonError, setJsonError] = useState<string | null>(null)

  const handleFormatJson = () => {
    if (!body.jsonExample.trim()) return
    try {
      const parsed = JSON.parse(body.jsonExample)
      onChange({
        ...body,
        jsonExample: JSON.stringify(parsed, null, 2),
      })
      setJsonError(null)
    } catch {
      setJsonError('Invalid JSON syntax (note: {{variables}} must be inside quotes to format).')
    }
  }

  const addField = () => {
    onChange({
      ...body,
      formFields: [
        ...body.formFields,
        {
          id: `bf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          key: '',
          value: '',
          description: '',
          enabled: true,
        },
      ],
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {BODY_TYPES.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange({ ...body, type: option.value })}
              className={cn(
                'rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                body.type === option.value
                  ? 'border-primary bg-blue-50 text-primary dark:bg-blue-950/40'
                  : 'border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        {body.type === 'json' && (
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={handleFormatJson}
            className="cursor-pointer"
          >
            <Braces className="size-3" />
            <span>Format JSON</span>
          </Button>
        )}
      </div>

      {body.type !== 'none' && (
        <div className="space-y-1.5">
          <Label htmlFor="body-desc" className="text-xs">
            Payload Description
          </Label>
          <Input
            id="body-desc"
            value={body.description}
            onChange={(e) => onChange({ ...body, description: e.target.value })}
            placeholder="Describe required fields and validation rules..."
            className="h-8 text-xs"
          />
        </div>
      )}

      {body.type === 'none' && (
        <div className="rounded-lg border border-dashed border-border py-8 px-4 text-center text-xs text-muted-foreground">
          This endpoint does not require a request body.
        </div>
      )}

      {body.type === 'json' && (
        <div className="space-y-1.5">
          <Textarea
            rows={10}
            value={body.jsonExample}
            onChange={(e) => {
              onChange({ ...body, jsonExample: e.target.value })
              if (jsonError) setJsonError(null)
            }}
            placeholder='{\n  "key": "value"\n}'
            className="font-mono text-xs bg-neutral-50/70 dark:bg-neutral-950 leading-relaxed"
          />
          {jsonError && <p className="text-xs text-amber-600 dark:text-amber-400">{jsonError}</p>}
        </div>
      )}

      {body.type === 'raw' && (
        <Textarea
          rows={8}
          value={body.rawExample}
          onChange={(e) => onChange({ ...body, rawExample: e.target.value })}
          placeholder="Raw text payload..."
          className="font-mono text-xs bg-neutral-50/70 dark:bg-neutral-950"
        />
      )}

      {(body.type === 'form_data' || body.type === 'url_encoded') && (
        <div className="space-y-2">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={addField}
              className="cursor-pointer"
            >
              <Plus className="size-3" />
              <span>Add Field</span>
            </Button>
          </div>
          {body.formFields.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border py-6 px-4 text-center text-xs text-muted-foreground">
              No form fields added yet.
            </div>
          ) : (
            <div className="rounded-lg border border-border divide-y divide-border/60">
              {body.formFields.map((field) => (
                <div
                  key={field.id}
                  className="grid grid-cols-12 gap-2 p-2.5 items-center"
                >
                  <div className="col-span-1">
                    <Switch
                      checked={field.enabled}
                      onCheckedChange={(checked) =>
                        onChange({
                          ...body,
                          formFields: body.formFields.map((f) =>
                            f.id === field.id ? { ...f, enabled: checked } : f
                          ),
                        })
                      }
                    />
                  </div>
                  <div className="col-span-4">
                    <Input
                      value={field.key}
                      onChange={(e) =>
                        onChange({
                          ...body,
                          formFields: body.formFields.map((f) =>
                            f.id === field.id
                              ? { ...f, key: e.target.value }
                              : f
                          ),
                        })
                      }
                      placeholder="Key"
                      className="h-8 text-xs font-mono"
                    />
                  </div>
                  <div className="col-span-6">
                    <Input
                      value={field.value}
                      onChange={(e) =>
                        onChange({
                          ...body,
                          formFields: body.formFields.map((f) =>
                            f.id === field.id
                              ? { ...f, value: e.target.value }
                              : f
                          ),
                        })
                      }
                      placeholder="Value or {{var}}"
                      className="h-8 text-xs font-mono"
                    />
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() =>
                        onChange({
                          ...body,
                          formFields: body.formFields.filter(
                            (f) => f.id !== field.id
                          ),
                        })
                      }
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
      )}
    </div>
  )
}
