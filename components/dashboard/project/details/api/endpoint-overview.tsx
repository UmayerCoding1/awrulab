'use client'

import React from 'react'
import { Check, Copy, Lock, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  constructEndpointUrl,
  formatAuthLabel,
  METHOD_BADGE_CLASSES,
} from '@/lib/project-api-utils'
import { useToast } from '@/provider/toster-provider'
import type { ApiEndpoint, ApiEnvironment } from '@/types/project-api'
import { cn } from '@/lib/utils'

interface EndpointOverviewProps {
  endpoint: ApiEndpoint
  environment: ApiEnvironment | null
  onChange: (patch: Partial<ApiEndpoint>) => void
}

export function EndpointOverview({
  endpoint,
  environment,
  onChange,
}: EndpointOverviewProps) {
  const [copied, setCopied] = React.useState(false)
  const { showToast } = useToast()

  const resolvedPreviewUrl = constructEndpointUrl(environment, endpoint, {
    maskSecrets: true,
    includeQuery: true,
  })

  const handleCopyUrl = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(resolvedPreviewUrl)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
      showToast({
        title: 'URL copied',
        subTitle: resolvedPreviewUrl,
        variant: 'info',
        duration: 1800,
      })
    } catch {
      showToast({
        title: 'Copy failed',
        subTitle: 'Clipboard permission is unavailable.',
        variant: 'error',
        duration: 2000,
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-neutral-50/70 dark:bg-neutral-900/60 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Resolved URL ({environment?.name ?? 'No Environment'})
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-neutral-200/70 dark:bg-neutral-800 px-2 py-0.5 text-[11px] font-medium text-neutral-700 dark:text-neutral-300">
            {endpoint.auth.type === 'none' ? (
              <ShieldCheck className="size-3 text-muted-foreground" />
            ) : (
              <Lock className="size-3 text-blue-600 dark:text-blue-400" />
            )}
            <span>{formatAuthLabel(endpoint.auth)}</span>
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-white dark:bg-neutral-900 px-3 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={cn(
                'inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10px] font-bold',
                METHOD_BADGE_CLASSES[endpoint.method]
              )}
            >
              {endpoint.method}
            </span>
            <code className="truncate font-mono text-xs text-neutral-900 dark:text-neutral-100">
              {resolvedPreviewUrl}
            </code>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Copy resolved URL"
            onClick={handleCopyUrl}
            className="shrink-0 cursor-pointer"
          >
            {copied ? (
              <Check className="size-3.5 text-emerald-500" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="overview-name" className="text-xs">
            Endpoint Name
          </Label>
          <Input
            id="overview-name"
            value={endpoint.name}
            onChange={(e) => onChange({ name: e.target.value })}
            className="h-8 text-xs"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="overview-path" className="text-xs">
            Relative Path
          </Label>
          <Input
            id="overview-path"
            value={endpoint.path}
            onChange={(e) => onChange({ path: e.target.value })}
            className="h-8 text-xs font-mono"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="overview-desc" className="text-xs">
          Documentation Description
        </Label>
        <Textarea
          id="overview-desc"
          rows={4}
          value={endpoint.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Document the purpose, side effects, and edge cases of this endpoint..."
          className="text-xs resize-none"
        />
      </div>
    </div>
  )
}
