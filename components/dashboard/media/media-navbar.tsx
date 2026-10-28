'use client'

import { useState } from 'react'
import { PrimaryButton } from '@/components/primary-button'
import { Plus, Settings, FolderPlus } from 'lucide-react'
import { AssetSearch } from './media-search'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogTrigger,
    DialogClose,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export default function MediaNavbar() {
    const [folderName, setFolderName] = useState('')

    const handleCreate = () => {
        if (!folderName.trim()) return
        setFolderName('')
    }

    return (
        <div className='flex w-full items-center gap-4 justify-between px-2 py-3 border-b'>
            <AssetSearch />

            <div className='flex gap-x-4 items-center'>
                <Settings size={15} className='cursor-pointer text-neutral-700 hover:text-black' />

                <Dialog>
                    <DialogTrigger
                        render={
                            <PrimaryButton className='h-10 min-h-10 rounded-md text-sm' childBtnStyleClass='rounded-md'>
                                <Plus size={13} />
                                Create New
                            </PrimaryButton>
                        }
                    />

                    <DialogContent className='sm:max-w-sm'>
                        <DialogHeader>
                            <div className='flex items-center gap-3 mb-1'>
                                <div className='size-9 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300'>
                                    <FolderPlus size={18} />
                                </div>
                                <div>
                                    <DialogTitle className='text-base'>New Folder</DialogTitle>
                                    <DialogDescription className='text-xs mt-0.5'>
                                        Give your folder a name to get started.
                                    </DialogDescription>
                                </div>
                            </div>
                        </DialogHeader>

                        <div className='space-y-1.5'>
                            <Label htmlFor='folder-name-input' className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>
                                Folder Name
                            </Label>
                            <Input
                                id='folder-name-input'
                                type='text'
                                placeholder='e.g. Brand Assets'
                                value={folderName}
                                onChange={(e) => setFolderName(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleCreate()
                                }}
                                autoFocus
                            />
                        </div>

                        <DialogFooter>
                            <DialogClose render={<Button variant='outline' />}>
                                Cancel
                            </DialogClose>
                            <DialogClose
                                render={<Button disabled={!folderName.trim()} />}
                                onClick={handleCreate}
                            >
                                Create Folder
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}
