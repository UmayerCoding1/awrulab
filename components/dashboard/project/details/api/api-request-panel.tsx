'use client'

import React from 'react'
import { Loader2, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  constructEndpointUrl,
  HTTP_METHODS,
  METHOD_BADGE_CLASSES,
} from '@/lib/project-api-utils'
import type {
  ApiEndpoint,
  ApiEnvironment,
  HttpMethod,
} from '@/types/project-api'
import { cn } from '@/lib/utils'

interface ApiRequestPanelProps {
  endpoint: ApiEndpoint
  environments: ApiEnvironment[]
  activeEnvironment: ApiEnvironment | null
  isSending: boolean
  onSelectEnvironment: (environmentId: string) => void
  onChangeMethod: (method: HttpMethod) => void
  onSendRequest: () => void
}

export function ApiRequestPanel({
  endpoint,
  environments,
  activeEnvironment,
  isSending,
  onSelectEnvironment,
  onChangeMethod,
  onSendRequest,
}: ApiRequestPanelProps) {
  const displayUrl = constructEndpointUrl(activeEnvironment, endpoint, {
    maskSecrets: true,
    includeQuery: true,
  })

  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-xs space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <Select
          value={endpoint.method}
          onValueChange={(value) => {
            if (value) onChangeMethod(value as HttpMethod)
          }}
        >
          <SelectTrigger
            size="sm"
            className={cn(
              'w-28 font-bold text-xs border',
              METHOD_BADGE_CLASSES[endpoint.method]
            )}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {HTTP_METHODS.map((m) => (
                <SelectItem key={m} value={m} className="font-semibold text-xs">
                  {m}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <div className="flex-1 min-w-0 rounded-md border border-border bg-neutral-50/80 dark:bg-neutral-950 px-3 py-1.5 font-mono text-xs text-neutral-900 dark:text-neutral-100 truncate">
          {displayUrl}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {environments.length > 0 && (
            <Select
              value={activeEnvironment?.id ?? ''}
              onValueChange={(value) => {
                if (value) onSelectEnvironment(value)
              }}
            >
              <SelectTrigger size="sm" className="w-36 text-xs">
                <SelectValue placeholder="Environment" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {environments.map((env) => (
                    <SelectItem key={env.id} value={env.id}>
                      {env.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}

          <Button
            type="button"
            size="sm"
            disabled={isSending}
            onClick={onSendRequest}
            className="h-8 cursor-pointer"
          >
            {isSending ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Play className="size-3.5" />
            )}
            <span>Send Request</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
