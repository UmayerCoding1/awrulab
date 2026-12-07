'use client'

import React from 'react'
import { ChevronRight, Home } from 'lucide-react'
import type { DocBreadcrumbItem } from '@/types/project-docs'
import { cn } from '@/lib/utils'

interface AttachmentsBreadcrumbProps {
  items: DocBreadcrumbItem[]
  onNavigate: (folderId: string | null) => void
}

export function AttachmentsBreadcrumb({ items, onNavigate }: AttachmentsBreadcrumbProps) {
  return (
    <nav
      aria-label="Folder navigation"
      className="flex items-center gap-1 overflow-x-auto scrollbar-hide text-xs"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        const isRoot = index === 0

        return (
          <React.Fragment key={item.id ?? 'root'}>
            {index > 0 && (
              <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/70" />
            )}
            <button
              type="button"
              disabled={isLast}
              onClick={() => onNavigate(item.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-2 py-1 whitespace-nowrap transition-colors',
                isLast
                  ? 'font-semibold text-neutral-900 dark:text-neutral-100 cursor-default'
                  : 'font-medium text-muted-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-foreground cursor-pointer'
              )}
            >
              {isRoot && <Home className="size-3.5 shrink-0" />}
              <span>{item.name}</span>
            </button>
          </React.Fragment>
        )
      })}
    </nav>
  )
}
