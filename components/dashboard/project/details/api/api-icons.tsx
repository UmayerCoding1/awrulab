import React from 'react'
import {
  Bell,
  Briefcase,
  Calendar,
  CheckSquare,
  Database,
  Folder,
  Layers,
  Shield,
  Users,
  Webhook,
  type LucideIcon,
} from 'lucide-react'
import type { ModuleIconName } from '@/types/project-api'
import { cn } from '@/lib/utils'

export const MODULE_ICONS: {
  value: ModuleIconName
  label: string
  icon: LucideIcon
}[] = [
  { value: 'shield', label: 'Shield', icon: Shield },
  { value: 'users', label: 'Users', icon: Users },
  { value: 'folder', label: 'Folder', icon: Folder },
  { value: 'check-square', label: 'Tasks', icon: CheckSquare },
  { value: 'briefcase', label: 'Business', icon: Briefcase },
  { value: 'calendar', label: 'Calendar', icon: Calendar },
  { value: 'bell', label: 'Notifications', icon: Bell },
  { value: 'webhook', label: 'Webhook', icon: Webhook },
  { value: 'database', label: 'Database', icon: Database },
  { value: 'layers', label: 'Layers', icon: Layers },
]

export const MODULE_COLORS: {
  value: string
  label: string
  wrapClass: string
  dotClass: string
}[] = [
  {
    value: 'blue',
    label: 'Blue',
    wrapClass:
      'bg-blue-50 text-blue-600 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60',
    dotClass: 'bg-blue-500',
  },
  {
    value: 'emerald',
    label: 'Emerald',
    wrapClass:
      'bg-emerald-50 text-emerald-600 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60',
    dotClass: 'bg-emerald-500',
  },
  {
    value: 'violet',
    label: 'Violet',
    wrapClass:
      'bg-violet-50 text-violet-600 ring-violet-200/70 dark:bg-violet-950/50 dark:text-violet-400 dark:ring-violet-800/60',
    dotClass: 'bg-violet-500',
  },
  {
    value: 'amber',
    label: 'Amber',
    wrapClass:
      'bg-amber-50 text-amber-600 ring-amber-200/70 dark:bg-amber-950/50 dark:text-amber-400 dark:ring-amber-800/60',
    dotClass: 'bg-amber-500',
  },
  {
    value: 'rose',
    label: 'Rose',
    wrapClass:
      'bg-rose-50 text-rose-600 ring-rose-200/70 dark:bg-rose-950/50 dark:text-rose-400 dark:ring-rose-800/60',
    dotClass: 'bg-rose-500',
  },
  {
    value: 'neutral',
    label: 'Neutral',
    wrapClass:
      'bg-neutral-100 text-neutral-700 ring-neutral-200/80 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700',
    dotClass: 'bg-neutral-500',
  },
]

export function ModuleIconBadge({
  icon,
  color = 'blue',
  size = 'md',
}: {
  icon: ModuleIconName
  color?: string
  size?: 'sm' | 'md'
}) {
  const iconEntry =
    MODULE_ICONS.find((item) => item.value === icon) ?? MODULE_ICONS[0]
  const colorEntry =
    MODULE_COLORS.find((item) => item.value === color) ?? MODULE_COLORS[0]
  const Icon = iconEntry.icon

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center ring-1',
        size === 'sm' ? 'h-7 w-7 rounded-md' : 'h-9 w-9 rounded-lg',
        colorEntry.wrapClass
      )}
    >
      <Icon className={size === 'sm' ? 'size-3.5' : 'size-4.5'} />
    </div>
  )
}
