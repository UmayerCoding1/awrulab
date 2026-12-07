'use client'

import React from 'react'
import { AlertCircle, Clock, HardDrive } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ApiTestResponse } from '@/types/project-api'
import { cn } from '@/lib/utils'

interface ApiResponsePanelProps {
  response: ApiTestResponse | null
}

function getStatusPillClass(status: number): string {
  if (status >= 200 && status < 300) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800/60'
  }
  if (status >= 400 && status < 500) {
    return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800/60'
  }
  return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-400 dark:border-rose-800/60'
}

export function ApiResponsePanel({ response }: ApiResponsePanelProps) {
  if (!response) return null

  const headerEntries = Object.entries(response.headers)

  return (
    <div className="rounded-xl border border-border bg-white dark:bg-neutral-900 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            Response
          </span>
          <span
            className={cn(
              'inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold tabular-nums',
              getStatusPillClass(response.status)
            )}
          >
            {response.status > 0
              ? `${response.status} ${response.statusText}`
              : response.statusText}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-muted-foreground tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" />
            {response.durationMs} ms
          </span>
          <span className="inline-flex items-center gap-1">
            <HardDrive className="size-3" />
            {response.sizeBytes} B
          </span>
        </div>
      </div>

      {response.error ? (
        <div className="rounded-lg border border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/30 p-3 flex items-start gap-2.5 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="size-4 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium">{response.error}</p>
            <p className="font-mono text-[11px] opacity-80 break-all">
              {response.resolvedUrl}
            </p>
          </div>
        </div>
      ) : (
        <Tabs defaultValue="body" className="w-full">
          <TabsList>
            <TabsTrigger value="body">Body</TabsTrigger>
            <TabsTrigger value="headers">
              Headers ({headerEntries.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="body" className="pt-2">
            <pre className="max-h-80 overflow-auto rounded-lg border border-border bg-neutral-50 dark:bg-neutral-950 p-3 font-mono text-xs text-neutral-900 dark:text-neutral-100 whitespace-pre-wrap break-words">
              {response.body || '(Empty response body)'}
            </pre>
          </TabsContent>

          <TabsContent value="headers" className="pt-2">
            {headerEntries.length === 0 ? (
              <p className="text-xs text-muted-foreground py-3">
                No response headers returned.
              </p>
            ) : (
              <div className="rounded-lg border border-border divide-y divide-border/60 max-h-64 overflow-y-auto text-xs">
                {headerEntries.map(([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-12 gap-2 px-3 py-2"
                  >
                    <span className="col-span-4 font-mono font-medium text-neutral-900 dark:text-neutral-100 truncate">
                      {key}
                    </span>
                    <span className="col-span-8 font-mono text-muted-foreground break-all">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
