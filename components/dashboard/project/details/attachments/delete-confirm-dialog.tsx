'use client'

import React from 'react'
import { Loader2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface DeleteConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  itemKind: 'folder' | 'file'
  itemName: string
  isSubmitting: boolean
  onConfirm: () => Promise<void>
}

export function DeleteConfirmDialog({
  open,
  onOpenChange,
  itemKind,
  itemName,
  isSubmitting,
  onConfirm,
}: DeleteConfirmDialogProps) {
  const handleConfirm = async () => {
    await onConfirm()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base text-destructive">
            <Trash2 className="size-4" />
            <span>Delete {itemKind === 'folder' ? 'Folder' : 'File'}</span>
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed">
            Are you sure you want to delete{' '}
            <span className="font-medium text-foreground">{itemName}</span>?{' '}
            {itemKind === 'folder'
              ? 'All nested folders and attachments inside it will also be permanently removed.'
              : 'This attachment will be permanently removed from the project.'}
          </DialogDescription>
        </DialogHeader>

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
            variant="destructive"
            size="sm"
            disabled={isSubmitting}
            onClick={handleConfirm}
            className="cursor-pointer"
          >
            {isSubmitting && <Loader2 className="size-3.5 animate-spin" />}
            <span>Delete</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
