import { PrimaryButton } from '@/components/primary-button'
import { Plus, Settings } from 'lucide-react'
import { AssetSearch } from './media-search';

export default function MediaNavbar() {
    return (
        <div className='flex w-full items-center gap-4 justify-between px-2 py-3 border-b'>
            <AssetSearch />

            <div className='flex gap-x-4 items-center'>
                <Settings size={15} className='cursor-pointer text-neutral-700 hover:text-black' />
                <PrimaryButton className='h-10 min-h-10 rounded-md text-sm' childBtnStyleClass='rounded-md'>
                    <Plus size={13} />
                    Create New
                </PrimaryButton>
            </div>
        </div>
    )
}
