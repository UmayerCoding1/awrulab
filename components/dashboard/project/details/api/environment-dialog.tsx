'use client'

import React, { useState } from 'react'
import { Globe, Loader2, Plus, Trash2 } from 'lucide-react'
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
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EnvironmentVariables } from './environment-variables'
import type {
  ApiAuthConfig,
  ApiEnvironment,
  ApiKeyValueRow,
  AuthType,
  EnvironmentVariable,
} from '@/types/project-api'

interface EnvironmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialEnvironment?: ApiEnvironment | null
  isSubmitting: boolean
  onSubmit: (
    data: Omit<ApiEnvironment, 'id' | 'projectId' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>
}

const PRESETS = ['Development', 'Staging', 'Production', 'Custom'] as const

export function EnvironmentDialog({
  open,
  onOpenChange,
  initialEnvironment,
  isSubmitting,
  onSubmit,
}: EnvironmentDialogProps) {
  const [name, setName] = useState(initialEnvironment?.name ?? '')
  const [description, setDescription] = useState(
    initialEnvironment?.description ?? ''
  )
  const [baseUrl, setBaseUrl] = useState(
    initialEnvironment?.baseUrl ?? 'http://localhost:7000/api/v1'
  )
  const [timeoutMs, setTimeoutMs] = useState(
    String(initialEnvironment?.timeoutMs ?? 30000)
  )
  const [defaultHeaders, setDefaultHeaders] = useState<ApiKeyValueRow[]>(
    initialEnvironment?.defaultHeaders ?? [
      {
        id: 'dh-init-1',
        key: 'Content-Type',
        value: 'application/json',
        description: 'JSON payload format',
        enabled: true,
      },
    ]
  )
  const [auth, setAuth] = useState<ApiAuthConfig>(
    initialEnvironment?.auth ?? { type: 'none' }
  )
  const [variables, setVariables] = useState<EnvironmentVariable[]>(
    initialEnvironment?.variables ?? []
  )
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Environment name is required.')
      return
    }
    if (!baseUrl.trim()) {
      setError('Base URL is required.')
      return
    }
    const parsedTimeout = Number(timeoutMs)
    await onSubmit({
      name: name.trim(),
      description: description.trim(),
      baseUrl: baseUrl.trim(),
      timeoutMs:
        Number.isFinite(parsedTimeout) && parsedTimeout > 0
          ? parsedTimeout
          : 30000,
      defaultHeaders,
      auth,
      variables,
    })
    onOpenChange(false)
  }

  const addDefaultHeader = () => {
    setDefaultHeaders((prev) => [
      ...prev,
      {
        id: `dh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        key: '',
        value: '',
        description: '',
        enabled: true,
      },
    ])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <Globe className="size-4 text-primary" />
            <span>
              {initialEnvironment ? 'Edit Environment' : 'Create Environment'}
            </span>
          </DialogTitle>
          <DialogDescription className="text-xs">
            Configure Base URL, request timeout, default auth, and environment variables.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="variables">
                Variables ({variables.length})
              </TabsTrigger>
              <TabsTrigger value="headers-auth">
                Headers & Auth
              </TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4 pt-3">
              {!initialEnvironment && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground mr-1">
                    Quick presets:
                  </span>
                  {PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setName(preset === 'Custom' ? '' : preset)
                        if (preset === 'Development') {
                          setBaseUrl('http://localhost:7000/api/v1')
                        } else if (preset === 'Staging') {
                          setBaseUrl('https://staging-api.example.com/api/v1')
                        } else if (preset === 'Production') {
                          setBaseUrl('https://api.example.com/api/v1')
                        }
                      }}
                      className="rounded-md border border-border bg-neutral-50 dark:bg-neutral-800 px-2 py-0.5 text-[11px] font-medium hover:bg-neutral-100 dark:hover:bg-neutral-700 cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="env-name" className="text-xs">
                    Environment Name
                  </Label>
                  <Input
                    id="env-name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (error) setError(null)
                    }}
                    placeholder="e.g. Development"
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="env-timeout" className="text-xs">
                    Request Timeout (ms)
                  </Label>
                  <Input
                    id="env-timeout"
                    type="number"
                    min={1000}
                    step={500}
                    value={timeoutMs}
                    onChange={(e) => setTimeoutMs(e.target.value)}
                    className="h-9 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="env-base-url" className="text-xs">
                  Base URL
                </Label>
                <Input
                  id="env-base-url"
                  value={baseUrl}
                  onChange={(e) => {
                    setBaseUrl(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="http://localhost:7000/api/v1"
                  className="h-9 text-xs font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="env-desc" className="text-xs">
                  Description
                </Label>
                <Textarea
                  id="env-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe when to use this environment..."
                  className="text-xs resize-none"
                />
              </div>
            </TabsContent>

            <TabsContent value="variables" className="pt-3 max-h-72 overflow-y-auto">
              <EnvironmentVariables
                variables={variables}
                onChange={setVariables}
              />
            </TabsContent>

            <TabsContent value="headers-auth" className="space-y-4 pt-3 max-h-72 overflow-y-auto">
              <div className="space-y-2.5">
                <Label className="text-xs font-semibold">
                  Default Authentication
                </Label>
                <Select
                  value={auth.type}
                  onValueChange={(value) => {
                    if (value) setAuth({ ...auth, type: value as AuthType })
                  }}
                >
                  <SelectTrigger size="sm" className="w-56 text-xs">
                    <SelectValue placeholder="Authentication type" />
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

                {auth.type === 'bearer' && (
                  <Input
                    value={auth.bearerToken ?? ''}
                    onChange={(e) =>
                      setAuth({ ...auth, bearerToken: e.target.value })
                    }
                    placeholder="Token or {{accessToken}}"
                    className="h-8 text-xs font-mono"
                  />
                )}

                {auth.type === 'api_key' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <Input
                      value={auth.apiKeyName ?? ''}
                      onChange={(e) =>
                        setAuth({ ...auth, apiKeyName: e.target.value })
                      }
                      placeholder="Header / Query Key"
                      className="h-8 text-xs font-mono"
                    />
                    <Input
                      value={auth.apiKeyValue ?? ''}
                      onChange={(e) =>
                        setAuth({ ...auth, apiKeyValue: e.target.value })
                      }
                      placeholder="Value or {{apiKey}}"
                      className="h-8 text-xs font-mono"
                    />
                    <Select
                      value={auth.apiKeyIn ?? 'header'}
                      onValueChange={(val) =>
                        setAuth({
                          ...auth,
                          apiKeyIn: (val as 'header' | 'query') ?? 'header',
                        })
                      }
                    >
                      <SelectTrigger size="sm" className="w-full text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="header">In Header</SelectItem>
                          <SelectItem value="query">In Query</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {auth.type === 'basic' && (
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      value={auth.basicUsername ?? ''}
                      onChange={(e) =>
                        setAuth({ ...auth, basicUsername: e.target.value })
                      }
                      placeholder="Username"
                      className="h-8 text-xs font-mono"
                    />
                    <Input
                      type="password"
                      value={auth.basicPassword ?? ''}
                      onChange={(e) =>
                        setAuth({ ...auth, basicPassword: e.target.value })
                      }
                      placeholder="Password or {{secret}}"
                      className="h-8 text-xs font-mono"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-border/60">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold">
                    Default Headers
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={addDefaultHeader}
                    className="cursor-pointer"
                  >
                    <Plus className="size-3" />
                    <span>Add Header</span>
                  </Button>
                </div>

                {defaultHeaders.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-12 gap-2 items-center"
                  >
                    <div className="col-span-1 flex justify-center">
                      <Switch
                        checked={row.enabled}
                        onCheckedChange={(checked) =>
                          setDefaultHeaders((prev) =>
                            prev.map((h) =>
                              h.id === row.id ? { ...h, enabled: checked } : h
                            )
                          )
                        }
                      />
                    </div>
                    <div className="col-span-4">
                      <Input
                        value={row.key}
                        onChange={(e) =>
                          setDefaultHeaders((prev) =>
                            prev.map((h) =>
                              h.id === row.id ? { ...h, key: e.target.value } : h
                            )
                          )
                        }
                        placeholder="Header key"
                        className="h-8 text-xs font-mono"
                      />
                    </div>
                    <div className="col-span-6">
                      <Input
                        value={row.value}
                        onChange={(e) =>
                          setDefaultHeaders((prev) =>
                            prev.map((h) =>
                              h.id === row.id
                                ? { ...h, value: e.target.value }
                                : h
                            )
                          )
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
                          setDefaultHeaders((prev) =>
                            prev.filter((h) => h.id !== row.id)
                          )
                        }
                        className="text-muted-foreground hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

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
                {initialEnvironment ? 'Save Environment' : 'Create Environment'}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
