import { StoragePipeline } from "./storage-pipline"



const SpanBoldText = ({ children }: { children: React.ReactNode }) => {
    return <span className='font-bold text-neutral-900 dark:text-neutral-200'>{children}</span>
}






export const MediaOverview = () => {
    return (
        <div className="border-b px-6 py-2 space-y-4">
            <div className="flex items-center justify-between ">
                <p className='text-lg font-semibold'>Storage Overview</p>
                <p className='text-neutral-400 text-sm font-medium flex gap-1'>You&apos;ve used <SpanBoldText>2.8 GB</SpanBoldText> of <SpanBoldText>20 GB</SpanBoldText>. <span className="hidden lg:flex"> Keep your storage optimized to avoid extra cost.</span></p>
            </div>

            <StoragePipeline
                totalBytes={20 * 1024 ** 3}
                videosBytes={5 * 1024 ** 3}
                imagesBytes={2 * 1024 ** 3}
                documentsBytes={2.5 * 1024 ** 3}
                othersBytes={2.5 * 1024 ** 3}
            />
        </div>
    )
}
