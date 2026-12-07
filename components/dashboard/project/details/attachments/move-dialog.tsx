'use client'

import React, { useMemo, useState } from 'react'
import { Check, Folder, FolderInput, Home, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { getDescendantFolderIds } from '@/lib/project-docs-mock'
import type { DocFolder } from '@/types/project-docs'
import { cn } from '@/lib/utils'

interface MoveDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  itemKind: 'folder' | 'file'
  itemId: string
  itemName: string
  currentParentId: string | null
  folders: DocFolder[]
  isSubmitting: boolean
  onSubmit: (targetFolderId: string | null) => Promise<void>
}

interface FolderNode {
  folder: DocFolder
  depth: number
}

function flattenFolderTree(folders: DocFolder[]): FolderNode[] {
  const byParent = new Map<string | null, DocFolder[]>()
  for (const folder of folders) {
    const list = byParent.get(folder.parentId) ?? []
    list.push(folder)
    byParent.set(folder.parentId, list)
  }

  const result: FolderNode[] = []
  const visit = (parentId: string | null, depth: number) => {
    const children = (byParent.get(parentId) ?? []).sort((a, b) =>
      a.name.localeCompare(b.name)
    )
    for (const child of children) {
      result.push({ folder: child, depth })
      visit(child.id, depth + 1)
    }
  }
  visit(null, 0)
  return result
}

export function MoveDialog({
  open,
  onOpenChange,
  itemKind,
  itemId,
  itemName,
  currentParentId,
  folders,
  isSubmitting,
  onSubmit,
}: MoveDialogProps) {
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(
    currentParentId
  )

  const blockedIds = useMemo(() => {
    if (itemKind !== 'folder') return new Set<string>()
    return getDescendantFolderIds(folders, itemId)
  }, [folders, itemId, itemKind])

  const flattenedFolders = useMemo(() => flattenFolderTree(folders), [folders])

  const handleConfirm = async () => {
    if (selectedFolderId === currentParentId) {
      onOpenChange(false)
      return
    }
    await onSubmit(selectedFolderId)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <FolderInput className="size-4 text-primary" />
            <span>Move {itemKind === 'folder' ? 'Folder' : 'File'}</span>
          </DialogTitle>
          <DialogDescription className="text-xs">
            Choose a destination folder for <span className="font-medium text-foreground">{itemName}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-64 overflow-y-auto rounded-lg border border-border divide-y divide-border/50">
          <button
            type="button"
            onClick={() => setSelectedFolderId(null)}
            className={cn(
              'flex w-full items-center justify-between px-3 py-2.5 text-left text-xs transition-colors cursor-pointer',
              selectedFolderId === null
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 font-medium'
                : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
            )}
          >
            <span className="flex items-center gap-2">
              <Home className="size-3.5 shrink-0" />
              <span>Project Attachments (Root)</span>
            </span>
            {selectedFolderId === null && <Check className="size-3.5 text-primary" />}
          </button>

          {flattenedFolders.map(({ folder, depth }) => {
            const isBlocked = blockedIds.has(folder.id)
            const isSelected = selectedFolderId === folder.id
            return (
              <button
                key={folder.id}
                type="button"
                disabled={isBlocked}
                onClick={() => setSelectedFolderId(folder.id)}
                style={{ paddingLeft: `${12 + depth * 18}px` }}
                className={cn(
                  'flex w-full items-center justify-between pr-3 py-2.5 text-left text-xs transition-colors',
                  isBlocked
                    ? 'opacity-45 cursor-not-allowed'
                    : 'cursor-pointer',
                  isSelected
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 font-medium'
                    : !isBlocked && 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                )}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Folder className="size-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                  <span className="truncate">{folder.name}</span>
                </span>
                {isSelected && <Check className="size-3.5 shrink-0 text-primary" />}
              </button>
            )
          })}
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
            type="button"
            size="sm"
            disabled={isSubmitting || selectedFolderId === currentParentId}
            onClick={handleConfirm}
            className="cursor-pointer"
          >
            {isSubmitting && <Loader2 className="size-3.5 animate-spin" />}
            <span>Move Here</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
