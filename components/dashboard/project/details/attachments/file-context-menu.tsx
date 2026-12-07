'use client'

import React from 'react'
import {
  Copy,
  Download,
  Eye,
  FolderInput,
  FolderOpen,
  Info,
  MoreVertical,
  Pencil,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { DocFile, DocFolder } from '@/types/project-docs'

interface FolderContextMenuProps {
  folder: DocFolder
  onOpen: (folder: DocFolder) => void
  onRename: (folder: DocFolder) => void
  onMove: (folder: DocFolder) => void
  onDelete: (folder: DocFolder) => void
}

export function FolderContextMenu({
  folder,
  onOpen,
  onRename,
  onMove,
  onDelete,
}: FolderContextMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={`Actions for ${folder.name}`}
            onClick={(e) => e.stopPropagation()}
            className="text-muted-foreground hover:text-foreground cursor-pointer"
          />
        }
      >
        <MoreVertical className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuItem onClick={() => onOpen(folder)} className="cursor-pointer">
          <FolderOpen className="size-3.5" />
          <span>Open</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onRename(folder)} className="cursor-pointer">
          <Pencil className="size-3.5" />
          <span>Rename</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onMove(folder)} className="cursor-pointer">
          <FolderInput className="size-3.5" />
          <span>Move to</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => onDelete(folder)}
          className="cursor-pointer"
        >
          <Trash2 className="size-3.5" />
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

interface FileContextMenuProps {
  file: DocFile
  onPreview: (file: DocFile) => void
  onDownload: (file: DocFile) => void
  onCopyLink: (file: DocFile) => void
  onDetails: (file: DocFile) => void
  onRename: (file: DocFile) => void
  onMove: (file: DocFile) => void
  onDelete: (file: DocFile) => void
}

export function FileContextMenu({
  file,
  onPreview,
  onDownload,
  onCopyLink,
  onDetails,
  onRename,
  onMove,
  onDelete,
}: FileContextMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={`Actions for ${file.name}`}
            onClick={(e) => e.stopPropagation()}
            className="text-muted-foreground hover:text-foreground cursor-pointer"
          />
        }
      >
        <MoreVertical className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuItem onClick={() => onPreview(file)} className="cursor-pointer">
          <Eye className="size-3.5" />
          <span>Preview</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onDownload(file)} className="cursor-pointer">
          <Download className="size-3.5" />
          <span>Download</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onCopyLink(file)} className="cursor-pointer">
          <Copy className="size-3.5" />
          <span>Copy link</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onDetails(file)} className="cursor-pointer">
          <Info className="size-3.5" />
          <span>File details</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onRename(file)} className="cursor-pointer">
          <Pencil className="size-3.5" />
          <span>Rename</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onMove(file)} className="cursor-pointer">
          <FolderInput className="size-3.5" />
          <span>Move to</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => onDelete(file)}
          className="cursor-pointer"
        >
          <Trash2 className="size-3.5" />
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
