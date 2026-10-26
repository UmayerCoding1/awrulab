import { KeyboardShortcut } from "@/hooks/useKeyboardShortcuts";



export const keyboardShortcuts: KeyboardShortcut[] = [
    {
        key: 'm',
        ctrl: true,
        href: '/dashboard/media',
    },
    {
        key: 'd',
        ctrl: true,
        href: '/dashboard',
    },
    {
        key: 'l',
        ctrl: true,
        href: '/dashboard/leads',
    },
    {
        key: 'a',
        ctrl: true,
        href: '/dashboard/assets',
    },
    {
        key: 's',
        ctrl: true,
        href: '/dashboard/settings',
    },
]
