'use client'

import React from 'react'
import { Lock } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { ApiAuthConfig, AuthType } from '@/types/project-api'

interface EndpointAuthProps {
  auth: ApiAuthConfig
  onChange: (auth: ApiAuthConfig) => void
}

export function EndpointAuth({ auth, onChange }: EndpointAuthProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-neutral-50/70 dark:bg-neutral-900/60 p-3 flex items-start gap-2.5">
        <Lock className="size-4 text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          Reference environment secrets like{' '}
          <code className="rounded bg-neutral-200/70 dark:bg-neutral-800 px-1 py-0.5 font-mono text-[11px] text-foreground">
            {'{{accessToken}}'}
          </code>{' '}
          instead of pasting raw tokens so credentials switch cleanly across environments.
        </p>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Authentication Scheme</Label>
        <Select
          value={auth.type}
          onValueChange={(value) => {
            if (value) onChange({ ...auth, type: value as AuthType })
          }}
        >
          <SelectTrigger size="sm" className="w-60 text-xs">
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

      {auth.type === 'bearer' && (
        <div className="space-y-1.5">
          <Label htmlFor="ep-auth-bearer" className="text-xs">
            Bearer Token
          </Label>
          <Input
            id="ep-auth-bearer"
            value={auth.bearerToken ?? ''}
            onChange={(e) =>
              onChange({ ...auth, bearerToken: e.target.value })
            }
            placeholder="{{accessToken}}"
            className="h-9 text-xs font-mono"
          />
        </div>
      )}

      {auth.type === 'api_key' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="ep-auth-key-name" className="text-xs">
              Key Name
            </Label>
            <Input
              id="ep-auth-key-name"
              value={auth.apiKeyName ?? ''}
              onChange={(e) =>
                onChange({ ...auth, apiKeyName: e.target.value })
              }
              placeholder="X-API-Key"
              className="h-9 text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ep-auth-key-val" className="text-xs">
              Value
            </Label>
            <Input
              id="ep-auth-key-val"
              value={auth.apiKeyValue ?? ''}
              onChange={(e) =>
                onChange({ ...auth, apiKeyValue: e.target.value })
              }
              placeholder="{{apiKey}}"
              className="h-9 text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Add To</Label>
            <Select
              value={auth.apiKeyIn ?? 'header'}
              onValueChange={(value) =>
                onChange({
                  ...auth,
                  apiKeyIn: (value as 'header' | 'query') ?? 'header',
                })
              }
            >
              <SelectTrigger className="w-full h-9 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="header">Header</SelectItem>
                  <SelectItem value="query">Query Params</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {auth.type === 'basic' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="ep-auth-basic-user" className="text-xs">
              Username
            </Label>
            <Input
              id="ep-auth-basic-user"
              value={auth.basicUsername ?? ''}
              onChange={(e) =>
                onChange({ ...auth, basicUsername: e.target.value })
              }
              placeholder="Username or {{basicUser}}"
              className="h-9 text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ep-auth-basic-pass" className="text-xs">
              Password
            </Label>
            <Input
              id="ep-auth-basic-pass"
              type="password"
              value={auth.basicPassword ?? ''}
              onChange={(e) =>
                onChange({ ...auth, basicPassword: e.target.value })
              }
              placeholder="{{basicSecret}}"
              className="h-9 text-xs font-mono"
            />
          </div>
        </div>
      )}
    </div>
  )
}
