export interface RevenueBreakdown {
    label: string;
    percentage: number;
    amount: string;
}

export interface RevenueMonthlyPoint {
    month: string;
    amount: number;
    heightPercentage: number;
    servicesAmount: number;
    templatesAmount: number;
}

export interface TotalRevenueData {
    amount: string;
    change: string;
    period: string;
    breakdown: RevenueBreakdown[];
    monthlyData: RevenueMonthlyPoint[];
}

export interface MetricCardData {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    subtitle: string;
    badgeText?: string;
}

export interface NewUserItem {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: string;
    plan: string;
    joinedTime: string;
    status: "online" | "away" | "offline";
}

export interface LeadPipelineStage {
    stage: string;
    count: number;
    value: string;
    percentage: number;
    color: string;
}

export interface UpcomingTaskItem {
    id: string;
    title: string;
    project: string;
    assignee: string;
    dueDate: string;
    priority: "HIGH" | "MEDIUM" | "LOW";
    completed: boolean;
}

export interface RecentLeadItem {
    id: string;
    name: string;
    company: string;
    service: string;
    budget: string;
    status: "NEW" | "CONTACTED" | "QUALIFIED" | "PROPOSAL_SENT" | "NEGOTIATION" | "WON";
    createdAt: string;
}

export interface RecentProposalItem {
    id: string;
    title: string;
    client: string;
    value: string;
    status: "SENT" | "ACCEPTED" | "UNDER_REVIEW" | "DRAFT";
    date: string;
}

export interface ActiveProjectItem {
    id: string;
    name: string;
    client: string;
    category: string;
    progress: number;
    status: "In Progress" | "Testing" | "Completed" | "Review";
    budget: string;
    deadline: string;
    teamCount: number;
}

export interface TemplateStoreItem {
    id: string;
    name: string;
    category: string;
    price: string;
    sales: number;
    revenue: string;
    growth: string;
}

export interface TemplateStoreSnapshotData {
    totalSales: number;
    totalRevenue: string;
    activeTemplates: number;
    templates: TemplateStoreItem[];
}

export interface AiAutomationAgentRun {
    id: string;
    agentName: string;
    trigger: string;
    status: "Success" | "Running" | "Failed";
    duration: string;
    executedAt: string;
}

export interface AiAutomationSnapshotData {
    activeWorkflows: number;
    totalRuns: string;
    successRate: string;
    timeSavedHours: number;
    recentRuns: AiAutomationAgentRun[];
}

export interface ActivityStreamItem {
    id: string;
    user: string;
    action: string;
    target: string;
    timeAgo: string;
    category: "lead" | "project" | "proposal" | "store" | "system";
}

export interface QuickActionItem {
    id: string;
    title: string;
    description: string;
    href: string;
    iconName: "UserPlus" | "FolderPlus" | "FileText" | "LayoutTemplate" | "Receipt" | "Bot";
}

export const totalRevenueData: TotalRevenueData = {
    amount: "$48,250",
    change: "+14.8%",
    period: "vs last month",
    breakdown: [
        { label: "Template", percentage: 52, amount: "$25,090" },
        { label: "Project", percentage: 35, amount: "$16,888" },
        { label: "Others", percentage: 13, amount: "$6,272" },
    ],
    monthlyData: [
        { month: "Jan", amount: 28400, heightPercentage: 45, servicesAmount: 12000, templatesAmount: 16400 },
        { month: "Feb", amount: 32100, heightPercentage: 55, servicesAmount: 14000, templatesAmount: 18100 },
        { month: "Mar", amount: 29800, heightPercentage: 50, servicesAmount: 11000, templatesAmount: 18800 },
        { month: "Apr", amount: 37500, heightPercentage: 70, servicesAmount: 16500, templatesAmount: 21000 },
        { month: "May", amount: 41200, heightPercentage: 82, servicesAmount: 18000, templatesAmount: 23200 },
        { month: "Jun", amount: 48250, heightPercentage: 100, servicesAmount: 22000, templatesAmount: 26250 },
    ],
};

export const topMetricCards: {
    totalProject: MetricCardData;
    newLeads: MetricCardData;
    proposals: MetricCardData;
    totalClient: MetricCardData;
} = {
    totalProject: {
        title: "Total Project",
        value: "42",
        change: "+14.2%",
        isPositive: true,
        subtitle: "18 in delivery",
        badgeText: "Active",
    },
    newLeads: {
        title: "New Leads",
        value: "148",
        change: "+22.5%",
        isPositive: true,
        subtitle: "34 this week",
        badgeText: "Pipeline",
    },
    proposals: {
        title: "Proposals",
        value: "28",
        change: "+8.4%",
        isPositive: true,
        subtitle: "78% acceptance",
        badgeText: "Sent",
    },
    totalClient: {
        title: "Total Client",
        value: "64",
        change: "+12.0%",
        isPositive: true,
        subtitle: "12 enterprise",
        badgeText: "Retained",
    },
};

export const newUsersList: NewUserItem[] = [
    {
        id: "usr-1",
        name: "Alexander Wright",
        email: "alex.wright@prismflow.io",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        role: "Product Lead",
        plan: "Enterprise",
        joinedTime: "12m ago",
        status: "online",
    },
    {
        id: "usr-2",
        name: "Sophia Chen",
        email: "sophia.c@novatech.co",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
        role: "Design Director",
        plan: "Team",
        joinedTime: "45m ago",
        status: "online",
    },
    {
        id: "usr-3",
        name: "Marcus Aurelius",
        email: "marcus@vanguard.ai",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
        role: "Tech Lead",
        plan: "Pro",
        joinedTime: "2h ago",
        status: "away",
    },
    {
        id: "usr-4",
        name: "Elena Rostova",
        email: "elena.r@orbitlabs.dev",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
        role: "Founder & CEO",
        plan: "Enterprise",
        joinedTime: "4h ago",
        status: "offline",
    },
    {
        id: "usr-5",
        name: "David Kim",
        email: "david.k@nexusapp.io",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
        role: "Fullstack Eng",
        plan: "Pro",
        joinedTime: "7h ago",
        status: "offline",
    },
];

export const leadPipelineData: LeadPipelineStage[] = [
    { stage: "New Inquiries", count: 48, value: "$138K", percentage: 85, color: "bg-blue-500" },
    { stage: "Contacted", count: 32, value: "$94K", percentage: 65, color: "bg-indigo-500" },
    { stage: "Qualified", count: 24, value: "$76K", percentage: 50, color: "bg-violet-500" },
    { stage: "Proposal Sent", count: 18, value: "$58K", percentage: 38, color: "bg-amber-500" },
    { stage: "Won & Closed", count: 12, value: "$42K", percentage: 25, color: "bg-emerald-500" },
];

export const upcomingTasksData: UpcomingTaskItem[] = [
    {
        id: "task-1",
        title: "Finalize AwruLab SaaS component system & design tokens",
        project: "AwruLab Platform",
        assignee: "Alex W.",
        dueDate: "Today, 5:00 PM",
        priority: "HIGH",
        completed: false,
    },
    {
        id: "task-2",
        title: "Connect Stripe payment webhooks for template store",
        project: "Store Infrastructure",
        assignee: "David K.",
        dueDate: "Tomorrow",
        priority: "HIGH",
        completed: false,
    },
    {
        id: "task-3",
        title: "Conduct AI automation workflow validation demo with Acme CTO",
        project: "Acme Corp AI Agent",
        assignee: "Awru Lab",
        dueDate: "Sep 26, 2026",
        priority: "MEDIUM",
        completed: false,
    },
    {
        id: "task-4",
        title: "Audit database indexing and query cache performance for leads table",
        project: "Performance",
        assignee: "Marcus A.",
        dueDate: "Sep 28, 2026",
        priority: "LOW",
        completed: true,
    },
];

export const recentLeadsData: RecentLeadItem[] = [
    {
        id: "lead-1",
        name: "James Thornton",
        company: "Acme Corp",
        service: "Web Application",
        budget: "$18,000",
        status: "NEGOTIATION",
        createdAt: "20 mins ago",
    },
    {
        id: "lead-2",
        name: "Fatima Al Rashidi",
        company: "Dubai Ventures",
        service: "AI Workflow Agent",
        budget: "$24,500",
        status: "QUALIFIED",
        createdAt: "2 hours ago",
    },
    {
        id: "lead-3",
        name: "Lucas Meyer",
        company: "Starlight Digital",
        service: "Next.js Platform",
        budget: "$9,200",
        status: "PROPOSAL_SENT",
        createdAt: "5 hours ago",
    },
    {
        id: "lead-4",
        name: "Maya Lin",
        company: "CyberPulse Tech",
        service: "Cloud Automation",
        budget: "$14,000",
        status: "NEW",
        createdAt: "1 day ago",
    },
];

export const recentProposalsData: RecentProposalItem[] = [
    {
        id: "prop-1",
        title: "Enterprise Design System & Component Library",
        client: "Acme Corp",
        value: "$16,500",
        status: "SENT",
        date: "Sep 24, 2026",
    },
    {
        id: "prop-2",
        title: "Custom AI Sales Copilot & Multi-Agent Pipeline",
        client: "Dubai Ventures",
        value: "$24,000",
        status: "ACCEPTED",
        date: "Sep 21, 2026",
    },
    {
        id: "prop-3",
        title: "Headless E-Commerce & Storefront Architecture",
        client: "Nova Retail",
        value: "$11,800",
        status: "UNDER_REVIEW",
        date: "Sep 19, 2026",
    },
    {
        id: "prop-4",
        title: "SaaS Dashboard Redesign & Performance Optimization",
        client: "Vanguard Health",
        value: "$19,500",
        status: "DRAFT",
        date: "Sep 18, 2026",
    },
];

export const activeProjectsData: ActiveProjectItem[] = [
    {
        id: "proj-1",
        name: "AwruLab SaaS Platform",
        client: "Acme Global",
        category: "Full Stack SaaS",
        progress: 82,
        status: "In Progress",
        budget: "$32,000",
        deadline: "Oct 15, 2026",
        teamCount: 5,
    },
    {
        id: "proj-2",
        name: "Autonomous AI Customer Service Agent",
        client: "Starlight Digital",
        category: "AI & Automation",
        progress: 94,
        status: "Testing",
        budget: "$18,500",
        deadline: "Oct 02, 2026",
        teamCount: 3,
    },
    {
        id: "proj-3",
        name: "Orbit Multi-Vendor Commerce Engine",
        client: "Nova Retail",
        category: "Next.js Commerce",
        progress: 56,
        status: "In Progress",
        budget: "$28,000",
        deadline: "Nov 20, 2026",
        teamCount: 4,
    },
    {
        id: "proj-4",
        name: "Cloud Telemetry & Log Monitoring System",
        client: "CyberPulse Tech",
        category: "Infrastructure",
        progress: 100,
        status: "Completed",
        budget: "$14,000",
        deadline: "Sep 22, 2026",
        teamCount: 2,
    },
];

export const templateStoreSnapshotData: TemplateStoreSnapshotData = {
    totalSales: 1248,
    totalRevenue: "$45,820",
    activeTemplates: 18,
    templates: [
        {
            id: "tpl-1",
            name: "Next.js SaaS Starter Pro",
            category: "SaaS & Dashboard",
            price: "$39",
            sales: 442,
            revenue: "$17,238",
            growth: "+24%",
        },
        {
            id: "tpl-2",
            name: "Agency Dark Studio Showcase",
            category: "Agency & Portfolio",
            price: "$29",
            sales: 368,
            revenue: "$10,672",
            growth: "+18%",
        },
        {
            id: "tpl-3",
            name: "Minimalist Commerce Storefront",
            category: "E-Commerce",
            price: "$34",
            sales: 256,
            revenue: "$8,704",
            growth: "+12%",
        },
        {
            id: "tpl-4",
            name: "AI Agents Workflow UI Kit",
            category: "AI & Tools",
            price: "$49",
            sales: 182,
            revenue: "$8,918",
            growth: "+38%",
        },
    ],
};

export const aiAutomationSnapshotData: AiAutomationSnapshotData = {
    activeWorkflows: 12,
    totalRuns: "14,820",
    successRate: "99.4%",
    timeSavedHours: 186,
    recentRuns: [
        {
            id: "run-1",
            agentName: "Lead Qualification & Enrichment Bot",
            trigger: "Inbound Form Submission",
            status: "Success",
            duration: "1.2s",
            executedAt: "3m ago",
        },
        {
            id: "run-2",
            agentName: "Proposal Draft Generator Agent",
            trigger: "Qualified Status Trigger",
            status: "Success",
            duration: "3.6s",
            executedAt: "18m ago",
        },
        {
            id: "run-3",
            agentName: "Automated Invoice Reconciliation",
            trigger: "Stripe Payment Event",
            status: "Success",
            duration: "2.1s",
            executedAt: "1h ago",
        },
        {
            id: "run-4",
            agentName: "Client Support Discord Router",
            trigger: "Community Discord Hook",
            status: "Running",
            duration: "0.8s",
            executedAt: "Just now",
        },
    ],
};

export const recentActivityData: ActivityStreamItem[] = [
    {
        id: "act-1",
        user: "Awru Lab",
        action: "accepted proposal contract for",
        target: "Acme Global SaaS Platform ($32,000)",
        timeAgo: "15m ago",
        category: "proposal",
    },
    {
        id: "act-2",
        user: "Alexander Wright",
        action: "registered as enterprise lead through",
        target: "LinkedIn Inbound Campaign",
        timeAgo: "42m ago",
        category: "lead",
    },
    {
        id: "act-3",
        user: "Stripe Engine",
        action: "processed template order for",
        target: "Next.js SaaS Starter Pro ($39.00)",
        timeAgo: "1h ago",
        category: "store",
    },
    {
        id: "act-4",
        user: "David Kim",
        action: "deployed release candidate to production for",
        target: "Orbit Commerce Engine v2.1",
        timeAgo: "3h ago",
        category: "project",
    },
    {
        id: "act-5",
        user: "AI Automation Agent",
        action: "synced 42 contacts and enriched profiles for",
        target: "Dubai Ventures Lead Group",
        timeAgo: "5h ago",
        category: "system",
    },
];

export const quickActionsData: QuickActionItem[] = [
    {
        id: "qa-1",
        title: "Create Lead",
        description: "Add a prospective client to the sales CRM",
        href: "/dashboard/leads",
        iconName: "UserPlus",
    },
    {
        id: "qa-2",
        title: "New Project",
        description: "Spin up a client workspace and tracker",
        href: "/dashboard/projects",
        iconName: "FolderPlus",
    },
    {
        id: "qa-3",
        title: "Draft Proposal",
        description: "Generate and send a proposal estimate",
        href: "/dashboard/proposals",
        iconName: "FileText",
    },
    {
        id: "qa-4",
        title: "Add Template",
        description: "Publish a new digital design asset or theme",
        href: "/dashboard/templates",
        iconName: "LayoutTemplate",
    },
    {
        id: "qa-5",
        title: "Create Invoice",
        description: "Issue a new billing statement to a client",
        href: "/dashboard/invoices",
        iconName: "Receipt",
    },
    {
        id: "qa-6",
        title: "Run AI Agent",
        description: "Execute a background automation task",
        href: "/dashboard/agents",
        iconName: "Bot",
    },
];
