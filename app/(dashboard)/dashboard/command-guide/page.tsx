'use client'

import React, { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import {
    Command,
    Search,
    ArrowUpRight,
    Copy,
    Check,
    Keyboard,
    Sparkles,
    LayoutDashboard,
    Image,
    Users,
    Folder,
    Settings,
    CornerDownLeft,
    CheckCircle2,
    SlidersHorizontal,
    BookOpen,
    Clock,
    Hash,
    ChevronRight,
    Compass,
    Laptop,
    Apple,
    Zap,
    X,
} from 'lucide-react'
import { keyboardShortcuts } from '@/config/keyboard-shortcuts'
import { KeyboardShortcut } from '@/hooks/useKeyboardShortcuts'

const routeIconMap: Record<string, React.ElementType> = {
    '/dashboard': LayoutDashboard,
    '/dashboard/media': Image,
    '/dashboard/leads': Users,
    '/dashboard/assets': Folder,
    '/dashboard/settings': Settings,
    '/dashboard/command-guide': Command,
}

const detailedContextMap: Record<string, { readTime: string; highlight: string; useCase: string }> = {
    '/dashboard': {
        readTime: '1 min read',
        highlight: 'Primary workspace cockpit',
        useCase: 'Instant jump back to your central performance dashboard, revenue metrics, and high-priority action items from any subpage.',
    },
    '/dashboard/media': {
        readTime: '2 min read',
        highlight: 'Storage & digital assets',
        useCase: 'Quickly open your upload manager, browse project media, preview attachments, and grab asset CDN links without mouse navigation.',
    },
    '/dashboard/leads': {
        readTime: '2 min read',
        highlight: 'Sales & customer acquisition',
        useCase: 'Jump right into ongoing client opportunities, view inbound prospect requests, and monitor your sales pipeline conversion stages.',
    },
    '/dashboard/assets': {
        readTime: '2 min read',
        highlight: 'Design kits & deliverables',
        useCase: 'Access project assets, templates, component libraries, and download production deliverables for active client engagements.',
    },
    '/dashboard/settings': {
        readTime: '1 min read',
        highlight: 'Preferences & team configuration',
        useCase: 'Fine-tune workspace permissions, configure personal profile details, toggle preferences, and adjust system integration credentials.',
    },
    '/dashboard/command-guide': {
        readTime: '1 min read',
        highlight: 'Interactive cheatsheet & manual',
        useCase: 'Brings you right back to this documentation handbook to reference hotkeys, test keystrokes live, and boost your daily typing velocity.',
    },
}

export default function CommandGuidePage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<string>('All')
    const [copiedKey, setCopiedKey] = useState<string | null>(null)
    const [activeShortcutKey, setActiveShortcutKey] = useState<string | null>(null)
    const [lastPressedKeys, setLastPressedKeys] = useState<string[]>([])
    const [isMac, setIsMac] = useState(false)

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setIsMac(/Mac|iPod|iPhone|iPad/.test(navigator.platform))
        }
    }, [])

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const keys: string[] = []
            if (event.ctrlKey) keys.push('Ctrl')
            if (event.metaKey) keys.push('⌘')
            if (event.altKey) keys.push('Alt')
            if (event.shiftKey) keys.push('Shift')
            if (event.key && !['Control', 'Meta', 'Alt', 'Shift'].includes(event.key)) {
                keys.push(event.key.toUpperCase())
            }

            if (keys.length > 0) {
                setLastPressedKeys(keys)
            }

            const matched = keyboardShortcuts.find((s) => {
                const keyMatches = event.key.toLowerCase() === s.key.toLowerCase()
                const modMatches = s.mod
                    ? event.ctrlKey || event.metaKey
                    : event.ctrlKey === (s.ctrl ?? false) && event.metaKey === (s.meta ?? false)
                const shiftMatches = event.shiftKey === (s.shift ?? false)
                const altMatches = event.altKey === (s.alt ?? false)
                return keyMatches && modMatches && shiftMatches && altMatches
            })

            if (matched) {
                setActiveShortcutKey(matched.key.toLowerCase())
                const timer = setTimeout(() => {
                    setActiveShortcutKey(null)
                }, 1200)
                return () => clearTimeout(timer)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { All: keyboardShortcuts.length }
        keyboardShortcuts.forEach((s) => {
            const cat = s.category || 'General'
            counts[cat] = (counts[cat] || 0) + 1
        })
        return counts
    }, [])

    const categories = useMemo(() => {
        return Object.keys(categoryCounts)
    }, [categoryCounts])

    const filteredShortcuts = useMemo(() => {
        return keyboardShortcuts.filter((shortcut) => {
            const matchesCategory =
                selectedCategory === 'All' || shortcut.category === selectedCategory

            const query = searchQuery.trim().toLowerCase()
            if (!query) return matchesCategory

            const matchesSearch =
                shortcut.key.toLowerCase().includes(query) ||
                shortcut.title?.toLowerCase().includes(query) ||
                shortcut.description?.toLowerCase().includes(query) ||
                shortcut.href?.toLowerCase().includes(query) ||
                shortcut.category?.toLowerCase().includes(query)

            return matchesCategory && matchesSearch
        })
    }, [searchQuery, selectedCategory])

    const handleCopy = (shortcut: KeyboardShortcut) => {
        const parts: string[] = []
        if (shortcut.ctrl) parts.push(isMac ? '⌘' : 'Ctrl')
        if (shortcut.meta) parts.push('⌘')
        if (shortcut.alt) parts.push('Alt')
        if (shortcut.shift) parts.push('Shift')
        parts.push(shortcut.key.toUpperCase())

        const text = parts.join(' + ')
        navigator.clipboard.writeText(text)
        setCopiedKey(shortcut.key)
        setTimeout(() => setCopiedKey(null), 1500)
    }

    const renderKeyBadges = (shortcut: KeyboardShortcut) => {
        const keys: string[] = []
        if (shortcut.ctrl) keys.push(isMac ? '⌘' : 'Ctrl')
        if (shortcut.meta) keys.push('⌘')
        if (shortcut.alt) keys.push('Alt')
        if (shortcut.shift) keys.push('Shift')
        keys.push(shortcut.key.toUpperCase())

        return (
            <div className="flex items-center gap-1.5 flex-wrap">
                {keys.map((k, index) => (
                    <React.Fragment key={`${k}-${index}`}>
                        <kbd className="min-w-8 h-8 px-2.5 inline-flex items-center justify-center text-xs font-semibold rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-100 shadow-xs font-mono select-none">
                            {k}
                        </kbd>
                        {index < keys.length - 1 && (
                            <span className="text-xs text-neutral-400 dark:text-neutral-500 font-bold">
                                +
                            </span>
                        )}
                    </React.Fragment>
                ))}
            </div>
        )
    }

    const featuredShortcut = keyboardShortcuts[0]

    return (
        <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-8 max-w-[1600px] mx-auto w-full">
            <header className="space-y-4 pb-6 border-b border-neutral-200/80 dark:border-neutral-800/80">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <BookOpen size={14} className="text-neutral-900 dark:text-white" />
                    <span>Documentation &bull; Knowledge Base &bull; Shortcuts</span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div className="space-y-2 max-w-3xl">
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50">
                            AwruLab Command Guide & Keyboard Manual
                        </h1>
                        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            A comprehensive editorial handbook to navigating every core section of the AwruLab platform at high velocity without lifting your fingers from the home row.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 flex-wrap">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium text-neutral-600 dark:text-neutral-300 shadow-xs">
                            <Clock size={13} className="text-neutral-400" />
                            <span>Updated Today</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800 text-xs font-semibold text-neutral-900 dark:text-white">
                            <Command size={13} />
                            <span>{keyboardShortcuts.length} Keybindings</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <main className="lg:col-span-8 xl:col-span-8 space-y-6">
                    {selectedCategory === 'All' && !searchQuery && featuredShortcut && (
                        <article className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-gradient-to-br from-neutral-50 via-white to-neutral-100/50 dark:from-neutral-900 dark:via-neutral-900/90 dark:to-neutral-800/40 p-6 md:p-8 shadow-xs space-y-5">
                            <div className="flex items-center justify-between gap-4">
                                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold">
                                    <Sparkles size={12} />
                                    <span>Featured Command</span>
                                </div>
                                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                                    Editorial Pick
                                </span>
                            </div>

                            <div className="space-y-2">
                                <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
                                    {featuredShortcut.title}: The Quickest Way Home
                                </h2>
                                <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                    {featuredShortcut.description}. Designed for rapid context switching when you need an immediate view of total metrics, active leads, revenue pipelines, and task schedules.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl border border-neutral-200/90 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/60 backdrop-blur-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="space-y-1">
                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                                        Trigger Combination
                                    </span>
                                    <div>{renderKeyBadges(featuredShortcut)}</div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleCopy(featuredShortcut)}
                                        className="px-3 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                                    >
                                        {copiedKey === featuredShortcut.key ? (
                                            <>
                                                <Check size={14} className="text-emerald-500" />
                                                <span>Copied!</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy size={14} />
                                                <span>Copy Keystroke</span>
                                            </>
                                        )}
                                    </button>

                                    {featuredShortcut.href && (
                                        <Link
                                            href={featuredShortcut.href}
                                            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 transition-opacity inline-flex items-center gap-1.5 shadow-xs"
                                        >
                                            <span>Launch Route</span>
                                            <ArrowUpRight size={14} />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </article>
                    )}

                    <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-50">
                                All Guide Entries
                            </h2>
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                                {filteredShortcuts.length} {filteredShortcuts.length === 1 ? 'article' : 'articles'}
                            </span>
                        </div>

                        {(searchQuery || selectedCategory !== 'All') && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery('')
                                    setSelectedCategory('All')
                                }}
                                className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                            >
                                <X size={13} />
                                <span>Reset filters</span>
                            </button>
                        )}
                    </div>

                    {filteredShortcuts.length === 0 ? (
                        <div className="p-12 text-center rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-3">
                            <Compass size={36} className="mx-auto text-neutral-400 dark:text-neutral-600" />
                            <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                                No matching command articles found
                            </h3>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto">
                                No documentation entries matched &ldquo;{searchQuery}&rdquo; within category &ldquo;{selectedCategory}&rdquo;.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery('')
                                    setSelectedCategory('All')
                                }}
                                className="px-4 py-2 text-xs font-medium rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 cursor-pointer shadow-xs"
                            >
                                Clear search criteria
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {filteredShortcuts.map((shortcut) => {
                                const IconComponent =
                                    (shortcut.href && routeIconMap[shortcut.href]) || Command
                                const details =
                                    (shortcut.href && detailedContextMap[shortcut.href]) || {
                                        readTime: '1 min read',
                                        highlight: 'Productivity shortcut',
                                        useCase: shortcut.description || 'Executes the targeted action across the platform.',
                                    }
                                const isMatchActive =
                                    activeShortcutKey === shortcut.key.toLowerCase()

                                return (
                                    <article
                                        key={`${shortcut.key}-${shortcut.href}`}
                                        className={`p-6 rounded-2xl border transition-all duration-200 ${
                                            isMatchActive
                                                ? 'border-neutral-900 dark:border-white bg-neutral-50 dark:bg-neutral-800 ring-2 ring-neutral-900 dark:ring-white shadow-md'
                                                : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-xs'
                                        }`}
                                    >
                                        <div className="space-y-4">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                                <div className="flex items-center gap-2.5 flex-wrap">
                                                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700/80">
                                                        {shortcut.category || 'General'}
                                                    </span>
                                                    <span className="text-neutral-300 dark:text-neutral-700">&bull;</span>
                                                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                                        {details.highlight}
                                                    </span>
                                                    <span className="text-neutral-300 dark:text-neutral-700">&bull;</span>
                                                    <span className="text-xs text-neutral-400 dark:text-neutral-500">
                                                        {details.readTime}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCopy(shortcut)}
                                                        title="Copy combination"
                                                        aria-label="Copy combination"
                                                        className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                                    >
                                                        {copiedKey === shortcut.key ? (
                                                            <Check size={14} className="text-emerald-500" />
                                                        ) : (
                                                            <Copy size={14} />
                                                        )}
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-4">
                                                <div className="size-11 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200 shrink-0">
                                                    <IconComponent size={20} />
                                                </div>

                                                <div className="space-y-1.5 flex-1">
                                                    <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                                                        {shortcut.title ?? `Action (${shortcut.key.toUpperCase()})`}
                                                    </h3>
                                                    <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                                        {shortcut.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-950/50 border border-neutral-100 dark:border-neutral-800/80 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                                <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                                                    Workflow Context:&nbsp;
                                                </span>
                                                {details.useCase}
                                            </div>

                                            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-neutral-100 dark:border-neutral-800/80">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                                                        Keystroke:
                                                    </span>
                                                    {renderKeyBadges(shortcut)}
                                                </div>

                                                {shortcut.href && (
                                                    <Link
                                                        href={shortcut.href}
                                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white transition-colors group"
                                                    >
                                                        <span>Navigate to {shortcut.href}</span>
                                                        <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                )
                            })}
                        </div>
                    )}
                </main>

                <aside className="lg:col-span-4 xl:col-span-4 space-y-6 lg:sticky lg:top-20">
                    <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/90 shadow-xs space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
                                <Search size={15} />
                                <span>Search Directory</span>
                            </h3>
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="text-[11px] text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                                >
                                    Clear
                                </button>
                            )}
                        </div>

                        <div className="relative">
                            <Search
                                size={14}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Type hotkey, keyword, or page..."
                                className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all"
                            />
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/90 shadow-xs space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800">
                            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
                                <SlidersHorizontal size={15} />
                                <span>Filter by Category</span>
                            </h3>
                            <span className="text-[11px] text-neutral-400">
                                {categories.length - 1} categories
                            </span>
                        </div>

                        <div className="space-y-1">
                            {categories.map((cat) => {
                                const isSelected = selectedCategory === cat
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                                            isSelected
                                                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold'
                                                : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Hash size={13} className={isSelected ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400'} />
                                            <span>{cat}</span>
                                        </div>
                                        <span
                                            className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                                                isSelected
                                                    ? 'bg-neutral-800 text-neutral-200 dark:bg-neutral-200 dark:text-neutral-800'
                                                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500'
                                            }`}
                                        >
                                            {categoryCounts[cat] || 0}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/90 shadow-xs space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800">
                            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
                                <Sparkles size={15} className="text-amber-500" />
                                <span>Live Keystroke Detector</span>
                            </h3>
                            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        </div>

                        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200/80 dark:border-neutral-800 min-h-[50px] flex items-center justify-center">
                            {lastPressedKeys.length > 0 ? (
                                <div className="flex items-center gap-1.5 flex-wrap justify-center">
                                    {lastPressedKeys.map((k, i) => (
                                        <kbd
                                            key={i}
                                            className="px-2 py-1 text-xs font-mono font-bold rounded-md bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-xs"
                                        >
                                            {k}
                                        </kbd>
                                    ))}
                                </div>
                            ) : (
                                <span className="text-xs text-neutral-400 italic">
                                    Press any key combination...
                                </span>
                            )}
                        </div>

                        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                            Try pressing <strong className="text-neutral-700 dark:text-neutral-300">Ctrl + D</strong> or <strong className="text-neutral-700 dark:text-neutral-300">Ctrl + M</strong> anywhere to test real-time capture.
                        </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/90 shadow-xs space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800">
                            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
                                <Keyboard size={15} />
                                <span>Modifier Platform</span>
                            </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setIsMac(false)}
                                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                    !isMac
                                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white shadow-xs'
                                        : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                                }`}
                            >
                                <Laptop size={14} />
                                <span>Windows / Linux</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsMac(true)}
                                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                    isMac
                                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white shadow-xs'
                                        : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                                }`}
                            >
                                <Apple size={14} />
                                <span>macOS</span>
                            </button>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-2.5">
                        <div className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200 font-bold text-xs">
                            <Zap size={14} className="text-amber-500" />
                            <span>Input Shield Guarantee</span>
                        </div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                            All hotkeys automatically suspend execution when you are typing inside text inputs, code editors, or search boxes to prevent unwanted redirects.
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    )
}
