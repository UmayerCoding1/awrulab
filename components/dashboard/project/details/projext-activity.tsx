"use client"

import { useMemo, useState } from "react"
import {
    Activity,
    Check,
    CheckCircle2,
    ChevronDown,
    Copy,
    FileText,
    FolderKanban,
    History,
    Paperclip,
    Pencil,
    Plus,
    Trash2,
    type LucideIcon,
} from "lucide-react"
import { format, formatDistanceToNow, isToday, isValid, isYesterday } from "date-fns"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { IActivity } from "@/store/project.store"

interface ProjectActivityProps {
    activitys: IActivity[]
}

type ActionFilter = "all" | "create" | "update" | "complete" | "delete"

interface ActionStyle {
    icon: LucideIcon
    iconBgClass: string
    badgeClass: string
}

const ACTION_FILTERS: { key: ActionFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "create", label: "Created" },
    { key: "update", label: "Updated" },
    { key: "complete", label: "Completed" },
    { key: "delete", label: "Deleted" },
]

const ACTION_STYLES: Record<string, ActionStyle> = {
    create: {
        icon: Plus,
        iconBgClass: "bg-emerald-50 text-emerald-600 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60",
        badgeClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
    },
    complete: {
        icon: CheckCircle2,
        iconBgClass: "bg-emerald-50 text-emerald-600 ring-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/60",
        badgeClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
    },
    update: {
        icon: Pencil,
        iconBgClass: "bg-blue-50 text-blue-600 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:ring-blue-800/60",
        badgeClass: "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
    },
    delete: {
        icon: Trash2,
        iconBgClass: "bg-red-50 text-red-600 ring-red-200/70 dark:bg-red-950/50 dark:text-red-400 dark:ring-red-800/60",
        badgeClass: "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400",
    },
}

const ENTITY_ICONS: Record<string, LucideIcon> = {
    task: CheckCircle2,
    subtask: CheckCircle2,
    project: FolderKanban,
    doc: FileText,
    docs: FileText,
    attachment: Paperclip,
    file: Paperclip,
}

const DEFAULT_ACTION_STYLE: ActionStyle = {
    icon: Activity,
    iconBgClass: "bg-neutral-100 text-neutral-600 ring-neutral-200/80 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700",
    badgeClass: "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
}

function getActionKey(action: string): Exclude<ActionFilter, "all"> | "" {
    const normalized = action.toLowerCase()
    if (normalized.includes("create") || normalized.includes("add")) return "create"
    if (normalized.includes("complete") || normalized.includes("done")) return "complete"
    if (normalized.includes("delete") || normalized.includes("remove")) return "delete"
    if (normalized.includes("update") || normalized.includes("edit") || normalized.includes("move") || normalized.includes("change")) return "update"
    return ""
}

function getActivityVisuals(activity: IActivity): ActionStyle {
    const actionKey = getActionKey(activity.action)
    const baseStyle = ACTION_STYLES[actionKey] ?? DEFAULT_ACTION_STYLE
    const entityIcon = ENTITY_ICONS[activity.entity.toLowerCase()]
    return {
        ...baseStyle,
        icon: actionKey ? baseStyle.icon : entityIcon ?? baseStyle.icon,
    }
}

function formatActivityTime(value: string) {
    const date = new Date(value)
    if (!isValid(date)) {
        return { relative: "", full: "", group: "Earlier" }
    }
    let group = "Earlier"
    if (isToday(date)) {
        group = "Today"
    } else if (isYesterday(date)) {
        group = "Yesterday"
    }
    return {
        relative: formatDistanceToNow(date, { addSuffix: true }),
        full: format(date, "MMM d, yyyy 'at' h:mm a"),
        group,
    }
}

export const ProjectActivity = ({ activitys = [] }: ProjectActivityProps) => {
    const [activeFilter, setActiveFilter] = useState<ActionFilter>("all")
    const [expandedId, setExpandedId] = useState<string | null>(null)
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const filterCounts = useMemo(() => {
        const counts: Record<ActionFilter, number> = {
            all: activitys.length,
            create: 0,
            update: 0,
            complete: 0,
            delete: 0,
        }
        for (const item of activitys) {
            const key = getActionKey(item.action)
            if (key) {
                counts[key] += 1
            }
        }
        return counts
    }, [activitys])

    const groupedActivities = useMemo(() => {
        const filtered = activeFilter === "all"
            ? activitys
            : activitys.filter((item) => getActionKey(item.action) === activeFilter)

        const groups = new Map<string, IActivity[]>()
        for (const item of filtered) {
            const { group } = formatActivityTime(item.createdAt)
            const list = groups.get(group) ?? []
            list.push(item)
            groups.set(group, list)
        }
        return Array.from(groups.entries())
    }, [activitys, activeFilter])

    const handleCopyEntityId = (entityId: string) => {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText(entityId)
            setCopiedId(entityId)
            setTimeout(() => setCopiedId((prev) => (prev === entityId ? null : prev)), 1500)
        }
    }

    return (
        <Card className="flex flex-col w-full h-full min-h-87.5 gap-0 py-0">
            <CardHeader className="py-4 px-5 border-b border-border/60 w-full gap-1">
                <CardTitle className="text-base font-semibold">Recent activity</CardTitle>
                <CardDescription className="text-xs">
                    Stay up to date with what&apos;s happening across the project.
                </CardDescription>
                {activitys.length > 0 && (
                    <CardAction>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {activitys.length} {activitys.length === 1 ? "event" : "events"}
                        </span>
                    </CardAction>
                )}
            </CardHeader>

            {activitys.length > 0 && (
                <div className="flex items-center gap-1.5 px-5 py-2.5 border-b border-border/50 bg-neutral-50/70 dark:bg-neutral-900/40 overflow-x-auto scrollbar-hide">
                    {ACTION_FILTERS.map((filter) => {
                        const count = filterCounts[filter.key]
                        const isActive = activeFilter === filter.key
                        if (filter.key !== "all" && count === 0) return null
                        return (
                            <button
                                key={filter.key}
                                type="button"
                                onClick={() => setActiveFilter(filter.key)}
                                className={cn(
                                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-xs"
                                        : "bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200/80 dark:border-neutral-700/80 hover:bg-neutral-100 dark:hover:bg-neutral-700/70"
                                )}
                            >
                                <span>{filter.label}</span>
                                <span
                                    className={cn(
                                        "rounded-full px-1.5 py-0.5 text-[10px] leading-none font-semibold tabular-nums",
                                        isActive
                                            ? "bg-white/20 text-primary-foreground"
                                            : "bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300"
                                    )}
                                >
                                    {count}
                                </span>
                            </button>
                        )
                    })}
                </div>
            )}

            <CardContent className="flex-1 overflow-y-auto max-h-72 px-5 py-3 scrollbar-hide">
                {activitys.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full min-h-52 text-center py-8 px-4">
                        <div className="w-11 h-11 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3">
                            <History className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
                        </div>
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                            No recent activity
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground max-w-60">
                            Updates to tasks, files, and project milestones will appear here.
                        </p>
                    </div>
                ) : groupedActivities.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full min-h-44 text-center py-6 px-4">
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                            No matching activity
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Try clearing the active filter to view all project events.
                        </p>
                        <button
                            type="button"
                            onClick={() => setActiveFilter("all")}
                            className="mt-3 text-xs font-medium text-primary hover:underline cursor-pointer"
                        >
                            Show all events
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {groupedActivities.map(([groupLabel, items]) => (
                            <div key={groupLabel} className="space-y-1.5">
                                <div className="flex items-center gap-2 px-1">
                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                        {groupLabel}
                                    </span>
                                    <span className="h-px flex-1 bg-border/60" />
                                </div>

                                <div className="relative">
                                    {items.map((activity, index) => {
                                        const visuals = getActivityVisuals(activity)
                                        const Icon = visuals.icon
                                        const { relative, full } = formatActivityTime(activity.createdAt)
                                        const isLast = index === items.length - 1
                                        const isExpanded = expandedId === activity.id

                                        return (
                                            <div
                                                key={activity.id}
                                                className="relative flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/40"
                                            >
                                                {!isLast && (
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute left-5.5 top-9 bottom-0 w-px bg-border"
                                                    />
                                                )}

                                                <div
                                                    className={cn(
                                                        "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1 mt-0.5",
                                                        visuals.iconBgClass
                                                    )}
                                                >
                                                    <Icon className="h-3.5 w-3.5" />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <button
                                                        type="button"
                                                        onClick={() => setExpandedId(isExpanded ? null : activity.id)}
                                                        className="w-full text-left flex items-start justify-between gap-2 cursor-pointer"
                                                    >
                                                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 leading-snug">
                                                            {activity.title}
                                                        </p>
                                                        <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                                                            {relative && (
                                                                <time
                                                                    dateTime={activity.createdAt}
                                                                    title={full}
                                                                    className="text-[11px] text-muted-foreground whitespace-nowrap"
                                                                >
                                                                    {relative}
                                                                </time>
                                                            )}
                                                            <ChevronDown
                                                                className={cn(
                                                                    "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
                                                                    isExpanded && "rotate-180"
                                                                )}
                                                            />
                                                        </div>
                                                    </button>

                                                    {activity.description && (
                                                        <p
                                                            className={cn(
                                                                "mt-0.5 text-xs text-muted-foreground leading-relaxed",
                                                                !isExpanded && "line-clamp-2"
                                                            )}
                                                        >
                                                            {activity.description}
                                                        </p>
                                                    )}

                                                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                                        {activity.entity && (
                                                            <span className="inline-flex items-center rounded-md bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 text-[10px] font-medium capitalize text-neutral-700 dark:text-neutral-300">
                                                                {activity.entity}
                                                            </span>
                                                        )}
                                                        {activity.action && (
                                                            <span
                                                                className={cn(
                                                                    "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-medium capitalize",
                                                                    visuals.badgeClass
                                                                )}
                                                            >
                                                                {activity.action}
                                                            </span>
                                                        )}
                                                        {isExpanded && activity.entityId && (
                                                            <button
                                                                type="button"
                                                                onClick={() => handleCopyEntityId(activity.entityId)}
                                                                className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-background px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                                                                title="Copy entity ID"
                                                            >
                                                                <span>#{activity.entityId.slice(0, 8)}</span>
                                                                {copiedId === activity.entityId ? (
                                                                    <Check className="h-2.5 w-2.5 text-emerald-500" />
                                                                ) : (
                                                                    <Copy className="h-2.5 w-2.5" />
                                                                )}
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
