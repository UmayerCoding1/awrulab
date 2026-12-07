'use client'

import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { ApiParamDefinition, ParamValueType } from '@/types/project-api'

interface EndpointParametersProps {
  pathParams: ApiParamDefinition[]
  queryParams: ApiParamDefinition[]
  onChangePathParams: (params: ApiParamDefinition[]) => void
  onChangeQueryParams: (params: ApiParamDefinition[]) => void
}

const PARAM_TYPES: ParamValueType[] = [
  'string',
  'number',
  'boolean',
  'array',
  'object',
]

function ParameterSection({
  title,
  subtitle,
  params,
  showEnabledToggle,
  onChange,
}: {
  title: string
  subtitle: string
  params: ApiParamDefinition[]
  showEnabledToggle: boolean
  onChange: (next: ApiParamDefinition[]) => void
}) {
  const handleAdd = () => {
    onChange([
      ...params,
      {
        id: `prm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: '',
        type: 'string',
        required: !showEnabledToggle,
        description: '',
        example: '',
        enabled: true,
      },
    ])
  }

  const handleUpdate = (id: string, patch: Partial<ApiParamDefinition>) => {
    onChange(
      params.map((item) => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  const handleRemove = (id: string) => {
    onChange(params.filter((item) => item.id !== id))
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            {title}
          </p>
          <p className="text-[11px] text-muted-foreground">{subtitle}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={handleAdd}
          className="cursor-pointer"
        >
          <Plus className="size-3" />
          <span>Add Param</span>
        </Button>
      </div>

      {params.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-5 px-4 text-center text-xs text-muted-foreground">
          No {title.toLowerCase()} defined.
        </div>
      ) : (
        <div className="rounded-lg border border-border divide-y divide-border/60 overflow-hidden">
          {params.map((param) => (
            <div
              key={param.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 items-center bg-white dark:bg-neutral-900"
            >
              <div className="sm:col-span-3">
                <Input
                  value={param.name}
                  onChange={(e) =>
                    handleUpdate(param.id, { name: e.target.value })
                  }
                  placeholder="Name"
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <Select
                  value={param.type}
                  onValueChange={(value) => {
                    if (value)
                      handleUpdate(param.id, { type: value as ParamValueType })
                  }}
                >
                  <SelectTrigger size="sm" className="w-full text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {PARAM_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Input
                  value={param.example}
                  onChange={(e) =>
                    handleUpdate(param.id, { example: e.target.value })
                  }
                  placeholder="Example"
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="sm:col-span-3">
                <Input
                  value={param.description}
                  onChange={(e) =>
                    handleUpdate(param.id, { description: e.target.value })
                  }
                  placeholder="Description"
                  className="h-8 text-xs"
                />
              </div>
              <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                <label className="inline-flex items-center gap-1 text-[11px] text-muted-foreground cursor-pointer">
                  <Switch
                    checked={showEnabledToggle ? param.enabled : param.required}
                    onCheckedChange={(checked) =>
                      handleUpdate(
                        param.id,
                        showEnabledToggle
                          ? { enabled: checked }
                          : { required: checked }
                      )
                    }
                  />
                  <span>{showEnabledToggle ? 'On' : 'Req'}</span>
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleRemove(param.id)}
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

export function EndpointParameters({
  pathParams,
  queryParams,
  onChangePathParams,
  onChangeQueryParams,
}: EndpointParametersProps) {
  return (
    <div className="space-y-6">
      <ParameterSection
        title="Path Parameters"
        subtitle="Dynamic URL segments matching :paramName in the endpoint path."
        params={pathParams}
        showEnabledToggle={false}
        onChange={onChangePathParams}
      />

      <ParameterSection
        title="Query Parameters"
        subtitle="Optional or required query string key/value parameters."
        params={queryParams}
        showEnabledToggle
        onChange={onChangeQueryParams}
      />
    </div>
  )
}
