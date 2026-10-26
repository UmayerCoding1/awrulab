
"use client"

interface StoragePipelineProps {
    totalBytes: number
    videosBytes: number
    imagesBytes: number
    documentsBytes: number
    othersBytes: number
}

const categories = [
    { key: "videos", label: "Videos", color: "bg-blue-500" },
    { key: "images", label: "Images", color: "bg-violet-500" },
    { key: "documents", label: "Documents", color: "bg-sky-400" },
    { key: "others", label: "Others", color: "bg-gray-500" },
] as const

const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B"

    const units = ["B", "KB", "MB", "GB", "TB"]
    const index = Math.min(
        Math.floor(Math.log(bytes) / Math.log(1024)),
        units.length - 1
    )

    return `${(bytes / 1024 ** index).toFixed(1)} ${units[index]}`
}

export function StoragePipeline({
    totalBytes,
    videosBytes,
    imagesBytes,
    documentsBytes,
    othersBytes,
}: StoragePipelineProps) {
    const values = {
        videos: videosBytes,
        images: imagesBytes,
        documents: documentsBytes,
        others: othersBytes,
    }

    const usedBytes = Object.values(values).reduce(
        (total, value) => total + value,
        0
    )

    const safeTotal = Math.max(totalBytes, 0)
    const freeBytes = Math.max(safeTotal - usedBytes, 0)
    const usagePercent =
        safeTotal > 0
            ? Math.min((usedBytes / safeTotal) * 100, 100)
            : 0

    return (
        <div className="w-full space-y-5 rounded-xl     ">


            <div className="space-y-2">
                <div
                    className="flex h-6 w-full overflow-hidden rounded-[3px] bg-gray-500/30"
                    role="progressbar"
                    aria-label="Storage usage"
                    aria-valuenow={Math.round(usagePercent)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                >
                    {categories.map((category) => {
                        const percent =
                            safeTotal > 0
                                ? (values[category.key] / safeTotal) * 100
                                : 0

                        return (
                            <div
                                key={category.key}
                                className={`${category.color} h-full transition-[width] duration-500`}
                                style={{ width: `${percent}%` }}
                                title={`${category.label}: ${formatBytes(values[category.key])}`}
                            />
                        )
                    })}
                </div>


            </div>

            <div className="flex items-center gap-10">
                {categories.map((category) => (
                    <div
                        key={category.key}
                        className="flex items-center gap-2.5"
                    >
                        <span
                            className={`size-2.5 shrink-0 rounded-sm ${category.color}`}
                        />

                        <span className="text-sm text-muted-foreground">
                            {category.label}
                        </span>

                        <span className="ml-auto text-sm font-medium tabular-nums">
                            {formatBytes(values[category.key])}
                        </span>
                    </div>
                ))}

                <div className="flex items-center gap-2.5">
                    <span className="size-2.5 shrink-0 rounded-sm bg-gray-500/30" />

                    <span className="text-sm text-muted-foreground">
                        Free space
                    </span>

                    <span className="ml-auto text-sm font-medium tabular-nums">
                        {formatBytes(freeBytes)}
                    </span>
                </div>
            </div>
        </div>
    )
}
