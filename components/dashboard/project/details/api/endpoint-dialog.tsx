'use client'

import React, { useState } from 'react'
import { Loader2, Webhook } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { HTTP_METHODS } from '@/lib/project-api-utils'
import type {
  ApiAuthConfig,
  ApiEndpoint,
  ApiEnvironment,
  AuthType,
  HttpMethod,
} from '@/types/project-api'

interface EndpointDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  activeEnvironment: ApiEnvironment | null
  initialEndpoint?: ApiEndpoint | null
  isSubmitting: boolean
  onSubmit: (data: {
    name: string
    method: HttpMethod
    path: string
    description: string
    auth: ApiAuthConfig
  }) => Promise<void>
}

export function EndpointDialog({
  open,
  onOpenChange,
  activeEnvironment,
  initialEndpoint,
  isSubmitting,
  onSubmit,
}: EndpointDialogProps) {
  const [name, setName] = useState(initialEndpoint?.name ?? '')
  const [method, setMethod] = useState<HttpMethod>(
    initialEndpoint?.method ?? 'GET'
  )
  const [path, setPath] = useState(initialEndpoint?.path ?? '/')
  const [description, setDescription] = useState(
    initialEndpoint?.description ?? ''
  )
  const [authType, setAuthType] = useState<AuthType>(
    initialEndpoint?.auth.type ?? 'bearer'
  )
  const [error, setError] = useState<string | null>(null)

  const basePreview = activeEnvironment?.baseUrl.replace(/\/+$/, '') || '{{baseUrl}}'
  const normalizedPreviewPath = path.trim().startsWith('/')
    ? path.trim()
    : `/${path.trim()}`

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Endpoint name is required.')
      return
    }
    const cleanPath = path.trim()
    if (!cleanPath) {
      setError('Endpoint path is required.')
      return
    }
    if (/^https?:\/\//i.test(cleanPath)) {
      setError('Enter only the relative path (e.g. /auth/login), not the full URL.')
      return
    }

    const auth: ApiAuthConfig =
      authType === 'bearer'
        ? {
            type: 'bearer',
            bearerToken:
              initialEndpoint?.auth.bearerToken ?? '{{accessToken}}',
          }
        : authType === 'api_key'
          ? {
              type: 'api_key',
              apiKeyName: initialEndpoint?.auth.apiKeyName ?? 'X-API-Key',
              apiKeyValue: initialEndpoint?.auth.apiKeyValue ?? '{{apiKey}}',
              apiKeyIn: initialEndpoint?.auth.apiKeyIn ?? 'header',
            }
          : authType === 'basic'
            ? {
                type: 'basic',
                basicUsername: initialEndpoint?.auth.basicUsername ?? '',
                basicPassword: initialEndpoint?.auth.basicPassword ?? '',
              }
            : { type: 'none' }

    await onSubmit({
      name: name.trim(),
      method,
      path: cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`,
      description: description.trim(),
      auth,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <Webhook className="size-4 text-primary" />
            <span>{initialEndpoint ? 'Edit Endpoint' : 'Add Endpoint'}</span>
          </DialogTitle>
          <DialogDescription className="text-xs">
            Keep Base URL and Endpoint Path separate so switching environments updates URLs automatically.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="ep-name" className="text-xs">
              Endpoint Name
            </Label>
            <Input
              id="ep-name"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError(null)
              }}
              placeholder="e.g. Login, Get User by ID"
              className="h-9 text-xs"
            />
          </div>

          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-4 space-y-1.5">
              <Label className="text-xs">Method</Label>
              <Select
                value={method}
                onValueChange={(value) => {
                  if (value) setMethod(value as HttpMethod)
                }}
              >
                <SelectTrigger className="w-full h-9 text-xs font-semibold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {HTTP_METHODS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-8 space-y-1.5">
              <Label htmlFor="ep-path" className="text-xs">
                Endpoint Path
              </Label>
              <Input
                id="ep-path"
                value={path}
                onChange={(e) => {
                  setPath(e.target.value)
                  if (error) setError(null)
                }}
                placeholder="/auth/login"
                className="h-9 text-xs font-mono"
              />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-neutral-50 dark:bg-neutral-900/60 px-3 py-2 text-[11px] font-mono text-muted-foreground break-all">
            {basePreview}
            {normalizedPreviewPath}
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">Authentication</Label>
            <Select
              value={authType}
              onValueChange={(value) => {
                if (value) setAuthType(value as AuthType)
              }}
            >
              <SelectTrigger className="w-full h-9 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="none">No Auth</SelectItem>
                  <SelectItem value="bearer">Bearer Token</SelectItem>
                  <SelectItem value="api_key">API Key</SelectItem>
                  <SelectItem value="basic">Basic Auth</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ep-desc" className="text-xs">
              Description
            </Label>
            <Textarea
              id="ep-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this endpoint does..."
              className="text-xs resize-none"
            />
          </div>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSubmitting}
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isSubmitting}
              className="cursor-pointer"
            >
              {isSubmitting && <Loader2 className="size-3.5 animate-spin" />}
              <span>
                {initialEndpoint ? 'Save Endpoint' : 'Create Endpoint'}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
