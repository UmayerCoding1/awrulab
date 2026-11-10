import { Bot, LayoutDashboard, Users, FileText, UserRound, BriefcaseBusiness, Folder, ListTodo, Workflow, FolderOpen, LifeBuoy, LayoutTemplate, ShoppingCart, Receipt, CreditCard, Repeat, MessageSquare, BarChart3, UsersRound, Settings, LucideIcon, MailCheck, CalendarCheck, Clock, Image, Command, Lock } from "lucide-react";

export interface AwruLabRoute {
    category: string;
    items: {
        title: string;
        href: string;
        icon: LucideIcon;
    }[];
}

export const awruLabRoutes: AwruLabRoute[] = [
    {
        category: "Main",
        items: [
            { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
        ],
    },
    {
        category: "Sales",
        items: [
            { title: "Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
            { title: "Availability", href: "/dashboard/availability", icon: Clock },
            { title: "Leads", href: "/dashboard/leads", icon: Users },
            { title: "Proposals", href: "/dashboard/proposals", icon: FileText },
            { title: "Clients", href: "/dashboard/clients", icon: UserRound },
            { title: "Services", href: "/dashboard/services", icon: BriefcaseBusiness },
            {
                title: "Email Verification",
                href: "/dashboard/email-verification",
                icon: MailCheck
            }
        ],
    },
    {
        category: "Delivery",
        items: [
            { title: "Projects", href: "/dashboard/projects", icon: Folder },
            { title: "Tasks", href: "/dashboard/tasks", icon: ListTodo },
            { title: "Automations", href: "/dashboard/automations", icon: Workflow },
            { title: "AI Agents", href: "/dashboard/agents", icon: Bot },
            { title: "Media", href: "/dashboard/media", icon: Image },
            { title: "Support", href: "/dashboard/support", icon: LifeBuoy },
        ],
    },
    {
        category: "Store",
        items: [
            { title: "Users", href: "/dashboard/users", icon: Users },
            { title: "Templates", href: "/dashboard/templates", icon: LayoutTemplate },
            { title: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
        ],
    },
    {
        category: "Finance",
        items: [
            { title: "Invoices", href: "/dashboard/invoices", icon: Receipt },
            { title: "Payments", href: "/dashboard/payments", icon: CreditCard },
            { title: "Subscriptions", href: "/dashboard/subscriptions", icon: Repeat },
        ],
    },
    {
        category: "System",
        items: [
            { title: "Messages", href: "/dashboard/messages", icon: MessageSquare },
            { title: 'Private key', href: '/dashboard/private-key', icon: Lock },
            { title: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
            { title: "Command Guide", href: "/dashboard/command-guide", icon: Command },
            { title: "Settings", href: "/dashboard/settings", icon: Settings },
        ],
    },
];