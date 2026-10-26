import { KeyboardShortcut } from "@/hooks/useKeyboardShortcuts";



export const keyboardShortcuts: KeyboardShortcut[] = [
    {
        key: 'd',
        ctrl: true,
        href: '/dashboard',
        title: 'Overview',
        description: 'Navigate to the main dashboard overview and analytics',
        category: 'Navigation',
    },
    {
        key: 'm',
        ctrl: true,
        href: '/dashboard/media',
        title: 'Media Library',
        description: 'Browse, manage, and upload media files',
        category: 'Navigation',
    },
    {
        key: 'l',
        ctrl: true,
        href: '/dashboard/leads',
        title: 'Leads Pipeline',
        description: 'Manage prospect inquiries and tracking stages',
        category: 'Sales',
    },
    {
        key: 'a',
        ctrl: true,
        href: '/dashboard/assets',
        title: 'Digital Assets',
        description: 'Explore digital assets, creative kits, and templates',
        category: 'Delivery',
    },
    {
        key: 's',
        ctrl: true,
        href: '/dashboard/settings',
        title: 'Settings',
        description: 'Configure workspace preferences and account details',
        category: 'System',
    },
    {
        key: 'g',
        ctrl: true,
        href: '/dashboard/command-guide',
        title: 'Command Guide',
        description: 'Quick reference for hotkeys and keyboard navigation',
        category: 'System',
    },
]
