'use client'

import React from 'react'
import {
  ArrowDownUp,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AttachmentsBreadcrumb } from './attachments-breadcrumb'
import type {
  DocBreadcrumbItem,
  DocFileCategory,
  DocSortField,
  DocSortOrder,
  DocViewMode,
} from '@/types/project-docs'
import { cn } from '@/lib/utils'

interface AttachmentsToolbarProps {
  breadcrumbs: DocBreadcrumbItem[]
  onNavigate: (folderId: string | null) => void
  searchQuery: string
  onSearchChange: (value: string) => void
  fileTypeFilter: 'all' | DocFileCategory
  onFileTypeFilterChange: (value: 'all' | DocFileCategory) => void
  sortField: DocSortField
  sortOrder: DocSortOrder
  onSortChange: (field: DocSortField, order: DocSortOrder) => void
  viewMode: DocViewMode
  onViewModeChange: (mode: DocViewMode) => void
}

const TYPE_OPTIONS: { value: 'all' | DocFileCategory; label: string }[] = [
  { value: 'all', label: 'All types' },
  { value: 'image', label: 'Images' },
  { value: 'pdf', label: 'PDFs' },
  { value: 'document', label: 'Documents' },
  { value: 'spreadsheet', label: 'Spreadsheets' },
  { value: 'archive', label: 'Archives' },
  { value: 'video', label: 'Videos' },
]

const SORT_OPTIONS: {
  value: string
  label: string
  field: DocSortField
  order: DocSortOrder
}[] = [
  { value: 'updatedAt-desc', label: 'Newest modified', field: 'updatedAt', order: 'desc' },
  { value: 'updatedAt-asc', label: 'Oldest modified', field: 'updatedAt', order: 'asc' },
  { value: 'name-asc', label: 'Name (A–Z)', field: 'name', order: 'asc' },
  { value: 'name-desc', label: 'Name (Z–A)', field: 'name', order: 'desc' },
  { value: 'size-desc', label: 'Largest first', field: 'size', order: 'desc' },
  { value: 'size-asc', label: 'Smallest first', field: 'size', order: 'asc' },
]

export function AttachmentsToolbar({
  breadcrumbs,
  onNavigate,
  searchQuery,
  onSearchChange,
  fileTypeFilter,
  onFileTypeFilterChange,
  sortField,
  sortOrder,
  onSortChange,
  viewMode,
  onViewModeChange,
}: AttachmentsToolbarProps) {
  const currentSortValue = `${sortField}-${sortOrder}`

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <AttachmentsBreadcrumb items={breadcrumbs} onNavigate={onNavigate} />

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:flex-none sm:w-56 min-w-44">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search files and folders..."
              aria-label="Search files and folders"
              className="h-8 pl-8 pr-7 text-xs"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <Select
            value={fileTypeFilter}
            onValueChange={(value) => {
              if (value) onFileTypeFilterChange(value as 'all' | DocFileCategory)
            }}
          >
            <SelectTrigger size="sm" className="w-34 text-xs">
              <SelectValue placeholder="File type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {TYPE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            value={currentSortValue}
            onValueChange={(value) => {
              const found = SORT_OPTIONS.find((opt) => opt.value === value)
              if (found) onSortChange(found.field, found.order)
            }}
          >
            <SelectTrigger size="sm" className="w-40 text-xs">
              <ArrowDownUp className="size-3 text-muted-foreground shrink-0" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex items-center rounded-md border border-border bg-neutral-50 dark:bg-neutral-800/70 p-0.5"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              onClick={() => onViewModeChange('grid')}
              className={cn(
                'h-6.5 w-7 rounded-sm cursor-pointer',
                viewMode === 'grid'
                  ? 'bg-white dark:bg-neutral-900 text-foreground shadow-xs'
                  : 'text-muted-foreground'
              )}
            >
              <LayoutGrid className="size-3.5" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              onClick={() => onViewModeChange('list')}
              className={cn(
                'h-6.5 w-7 rounded-sm cursor-pointer',
                viewMode === 'list'
                  ? 'bg-white dark:bg-neutral-900 text-foreground shadow-xs'
                  : 'text-muted-foreground'
              )}
            >
              <List className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
