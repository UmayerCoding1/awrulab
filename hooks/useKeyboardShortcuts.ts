
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export interface KeyboardShortcut {
    key: string
    href?: string
    action?: () => void
    ctrl?: boolean
    shift?: boolean
    alt?: boolean
    meta?: boolean
    mod?: boolean
    allowInInput?: boolean
    preventDefault?: boolean
    title?: string
    description?: string
    category?: string
}

export function useKeyboardShortcuts(
    shortcuts: KeyboardShortcut[]
) {
    const router = useRouter()

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const target = event.target

            const isEditable =
                target instanceof HTMLElement &&
                (target.isContentEditable ||
                    target.closest(
                        'input, textarea, select, [contenteditable="true"]'
                    ) !== null)

            for (const shortcut of shortcuts) {
                const keyMatches =
                    event.key.toLowerCase() === shortcut.key.toLowerCase()

                const modMatches = shortcut.mod
                    ? event.ctrlKey || event.metaKey
                    : event.ctrlKey === (shortcut.ctrl ?? false) &&
                    event.metaKey === (shortcut.meta ?? false)

                const modifiersMatch =
                    modMatches &&
                    event.shiftKey === (shortcut.shift ?? false) &&
                    event.altKey === (shortcut.alt ?? false)

                if (!keyMatches || !modifiersMatch) continue
                if (isEditable && !shortcut.allowInInput) continue

                if (shortcut.preventDefault !== false) {
                    event.preventDefault()
                }

                if (shortcut.href) {
                    router.push(shortcut.href)
                } else {
                    shortcut.action?.()
                }

                return
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [router, shortcuts])
}
