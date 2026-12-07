'use client'

import React, { useState } from 'react'
import { Layers, Loader2 } from 'lucide-react'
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
import { MODULE_COLORS, MODULE_ICONS } from './api-icons'
import type { ApiModule, ModuleIconName } from '@/types/project-api'
import { cn } from '@/lib/utils'

interface ModuleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialModule?: ApiModule | null
  isSubmitting: boolean
  onSubmit: (data: {
    name: string
    description: string
    icon: ModuleIconName
    color: string
  }) => Promise<void>
}

export function ModuleDialog({
  open,
  onOpenChange,
  initialModule,
  isSubmitting,
  onSubmit,
}: ModuleDialogProps) {
  const [name, setName] = useState(initialModule?.name ?? '')
  const [description, setDescription] = useState(
    initialModule?.description ?? ''
  )
  const [icon, setIcon] = useState<ModuleIconName>(
    initialModule?.icon ?? 'layers'
  )
  const [color, setColor] = useState(initialModule?.color ?? 'blue')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Module name is required.')
      return
    }
    await onSubmit({
      name: name.trim(),
      description: description.trim(),
      icon,
      color,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <Layers className="size-4 text-primary" />
            <span>{initialModule ? 'Edit Module' : 'Create Module'}</span>
          </DialogTitle>
          <DialogDescription className="text-xs">
            Organize related endpoints under a single API collection.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="mod-name" className="text-xs">
              Module Name
            </Label>
            <Input
              id="mod-name"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError(null)
              }}
              placeholder="e.g. Authentication, Users, Bookings"
              className="h-9 text-xs"
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="mod-desc" className="text-xs">
              Description
            </Label>
            <Textarea
              id="mod-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What endpoints belong in this module?"
              className="text-xs resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">Icon</Label>
            <div className="grid grid-cols-5 gap-1.5">
              {MODULE_ICONS.map((entry) => {
                const Icon = entry.icon
                const active = icon === entry.value
                return (
                  <button
                    key={entry.value}
                    type="button"
                    onClick={() => setIcon(entry.value)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-1 rounded-lg border py-2 text-[10px] transition-colors cursor-pointer',
                      active
                        ? 'border-primary bg-blue-50 text-primary dark:bg-blue-950/40'
                        : 'border-border hover:bg-neutral-50 dark:hover:bg-neutral-800/60 text-muted-foreground'
                    )}
                  >
                    <Icon className="size-4" />
                    <span>{entry.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">Accent Color</Label>
            <div className="flex flex-wrap items-center gap-2">
              {MODULE_COLORS.map((entry) => {
                const active = color === entry.value
                return (
                  <button
                    key={entry.value}
                    type="button"
                    onClick={() => setColor(entry.value)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                      active
                        ? 'border-primary bg-blue-50/70 text-foreground dark:bg-blue-950/40'
                        : 'border-border text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <span className={cn('h-2 w-2 rounded-full', entry.dotClass)} />
                    <span>{entry.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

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
              <span>{initialModule ? 'Save Module' : 'Create Module'}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
