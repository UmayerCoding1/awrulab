'use client'

import React, { useState } from 'react'
import { Check, Pencil, Trash2, Webhook } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useSendApiRequest } from '@/hooks/useProjectApi'
import { ApiRequestPanel } from './api-request-panel'
import { ApiResponsePanel } from './api-response-panel'
import { EndpointOverview } from './endpoint-overview'
import { EndpointHeaders } from './endpoint-headers'
import { EndpointParameters } from './endpoint-parameters'
import { EndpointBody } from './endpoint-body'
import { EndpointAuth } from './endpoint-auth'
import { EndpointResponses } from './endpoint-responses'
import { EndpointExamples } from './endpoint-examples'
import type {
  ApiEndpoint,
  ApiEnvironment,
  ApiTestResponse,
} from '@/types/project-api'

interface EndpointDetailsProps {
  endpoint: ApiEndpoint | null
  environments: ApiEnvironment[]
  activeEnvironment: ApiEnvironment | null
  onSelectEnvironment: (environmentId: string) => void
  onUpdateEndpoint: (patch: Partial<ApiEndpoint>) => void
  onEditEndpoint: (endpoint: ApiEndpoint) => void
  onDeleteEndpoint: (endpoint: ApiEndpoint) => void
  onAddEndpoint: () => void
}

export function EndpointDetails({
  endpoint,
  environments,
  activeEnvironment,
  onSelectEnvironment,
  onUpdateEndpoint,
  onEditEndpoint,
  onDeleteEndpoint,
  onAddEndpoint,
}: EndpointDetailsProps) {
  const [lastResponses, setLastResponses] = useState<
    Record<string, ApiTestResponse | null>
  >({})
  const sendRequest = useSendApiRequest()

  if (!endpoint) {
    return (
      <Card className="border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0 h-full min-h-96">
        <CardContent className="flex flex-col items-center justify-center text-center py-16 px-4">
          <div className="w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-3 ring-1 ring-blue-200/70 dark:ring-blue-800/60">
            <Webhook className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Select an endpoint to inspect
          </h3>
          <p className="mt-1 text-xs text-muted-foreground max-w-72">
            Choose an endpoint from the sidebar or create a new one to manage parameters, schemas, and live requests.
          </p>
          <Button
            type="button"
            size="sm"
            onClick={onAddEndpoint}
            className="mt-4 cursor-pointer"
          >
            Add Endpoint
          </Button>
        </CardContent>
      </Card>
    )
  }

  const activeTestResponse = lastResponses[endpoint.id] ?? null

  const handleSend = async () => {
    const result = await sendRequest.mutateAsync({
      endpoint,
      environment: activeEnvironment,
    })
    setLastResponses((prev) => ({
      ...prev,
      [endpoint.id]: result,
    }))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 shadow-xs">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
            {endpoint.name}
          </h3>
          <p className="text-xs text-muted-foreground truncate">
            {endpoint.description || 'No description documented.'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
            <Check className="size-3" />
            Synced
          </span>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => onEditEndpoint(endpoint)}
            className="cursor-pointer"
          >
            <Pencil className="size-3" />
            <span>Edit</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Delete endpoint"
            onClick={() => onDeleteEndpoint(endpoint)}
            className="text-muted-foreground hover:text-destructive cursor-pointer"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </div>

      <ApiRequestPanel
        endpoint={endpoint}
        environments={environments}
        activeEnvironment={activeEnvironment}
        isSending={sendRequest.isPending}
        onSelectEnvironment={onSelectEnvironment}
        onChangeMethod={(method) => onUpdateEndpoint({ method })}
        onSendRequest={handleSend}
      />

      {activeTestResponse && <ApiResponsePanel response={activeTestResponse} />}

      <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
        <CardContent className="p-4">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full justify-start overflow-x-auto scrollbar-hide">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="headers">
                Headers ({endpoint.headers.length})
              </TabsTrigger>
              <TabsTrigger value="parameters">
                Parameters ({endpoint.pathParams.length + endpoint.queryParams.length})
              </TabsTrigger>
              <TabsTrigger value="body">Body</TabsTrigger>
              <TabsTrigger value="auth">Auth</TabsTrigger>
              <TabsTrigger value="responses">
                Responses ({endpoint.responses.length})
              </TabsTrigger>
              <TabsTrigger value="examples">
                Examples ({endpoint.examples.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="pt-4">
              <EndpointOverview
                endpoint={endpoint}
                environment={activeEnvironment}
                onChange={onUpdateEndpoint}
              />
            </TabsContent>

            <TabsContent value="headers" className="pt-4">
              <EndpointHeaders
                headers={endpoint.headers}
                onChange={(headers) => onUpdateEndpoint({ headers })}
              />
            </TabsContent>

            <TabsContent value="parameters" className="pt-4">
              <EndpointParameters
                pathParams={endpoint.pathParams}
                queryParams={endpoint.queryParams}
                onChangePathParams={(pathParams) =>
                  onUpdateEndpoint({ pathParams })
                }
                onChangeQueryParams={(queryParams) =>
                  onUpdateEndpoint({ queryParams })
                }
              />
            </TabsContent>

            <TabsContent value="body" className="pt-4">
              <EndpointBody
                body={endpoint.body}
                onChange={(body) => onUpdateEndpoint({ body })}
              />
            </TabsContent>

            <TabsContent value="auth" className="pt-4">
              <EndpointAuth
                auth={endpoint.auth}
                onChange={(auth) => onUpdateEndpoint({ auth })}
              />
            </TabsContent>

            <TabsContent value="responses" className="pt-4">
              <EndpointResponses
                responses={endpoint.responses}
                onChange={(responses) => onUpdateEndpoint({ responses })}
              />
            </TabsContent>

            <TabsContent value="examples" className="pt-4">
              <EndpointExamples
                examples={endpoint.examples}
                onChange={(examples) => onUpdateEndpoint({ examples })}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
