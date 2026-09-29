import { LeadPriority, LeadStatus } from "@/lib/lead-mock-data"
import { Bell, Building2, Calendar, Circle, Clock, Download, Flag, Globe, Link2, ListFilter, Mail, MapPin, PenLine, Tag, User, Users } from "lucide-react"

export interface LeadsFiltersState {
    status: LeadStatus[]
    priority: LeadPriority[]
    source: string[]
    owner: string[]
    country: string[]
    industry: string[]
    tags: string[]
    dateAdded: string
    lastContacted: string
    followUp: string
}

export const statusItems: { value: LeadStatus; dotClass: string; label: string }[] = [
    { value: 'NEW', label: 'New', dotClass: 'bg-blue-500' },
    { value: 'CONTACTED', label: 'Contacted', dotClass: 'bg-neutral-400' },
    { value: 'QUALIFIED', label: 'Qualified', dotClass: 'bg-violet-500' },
    { value: 'PROPOSAL_SENT', label: 'Proposal Sent', dotClass: 'bg-amber-500' },
    { value: 'NEGOTIATION', label: 'Negotiation', dotClass: 'bg-orange-500' },
    { value: 'WON', label: 'Won', dotClass: 'bg-emerald-500' },
    { value: 'LOST', label: 'Lost', dotClass: 'bg-red-500' },
];

export const priorityItems: { value: LeadPriority; label: string; dotClass: string }[] = [
    { value: 'HIGH', label: 'High', dotClass: 'bg-red-500' },
    { value: 'MEDIUM', label: 'Medium', dotClass: 'bg-amber-400' },
    { value: 'LOW', label: 'Low', dotClass: 'bg-neutral-400' },
]

export const sourceItems: { value: string; label: string; Icon: React.ElementType }[] = [
    { value: 'Google Maps', label: 'Google Maps', Icon: MapPin },
    { value: 'LinkedIn', label: 'LinkedIn', Icon: Link2 },
    { value: 'Website', label: 'Website', Icon: Globe },
    { value: 'Referral', label: 'Referral', Icon: Users },
    { value: 'Cold Outreach', label: 'Cold Outreach', Icon: Mail },
    { value: 'Manual', label: 'Manual', Icon: PenLine },
    { value: 'Import', label: 'Import', Icon: Download },
]

export const ownerItems = [
    { value: 'umayer', label: 'Umayer Hossain', initials: 'U', color: 'bg-blue-500' },
    { value: 'ayesha', label: 'Ayesha Rahman', initials: 'A', color: 'bg-purple-500' },
    { value: 'rafiul', label: 'Rafiul Islam', initials: 'R', color: 'bg-emerald-500' },
    { value: 'unassigned', label: 'Unassigned', initials: '?', color: 'bg-neutral-300 dark:bg-neutral-600' },
];


export const countryItems = ['Bangladesh', 'USA', 'UK', 'Canada', 'Australia', 'India']

export const industryItems = ['SaaS', 'E-commerce', 'Agency', 'Healthcare', 'Education', 'Real Estate']

export const tagItems: { value: string; label: string; className: string }[] = [
    { value: 'high_value', label: 'High Value', className: 'bg-blue-50 text-blue-700 border-blue-200/60 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800/40' },
    { value: 'potential_client', label: 'Potential Client', className: 'bg-violet-50 text-violet-700 border-violet-200/60 dark:bg-violet-950/40 dark:text-violet-400 dark:border-violet-800/40' },
    { value: 'follow_up', label: 'Follow Up', className: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/40' },
    { value: 'website_needed', label: 'Website Needed', className: 'bg-amber-50 text-amber-700 border-amber-200/60 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800/40' },
    { value: 'ai_opportunity', label: 'AI Opportunity', className: 'bg-yellow-50 text-yellow-700 border-yellow-200/60 dark:bg-yellow-950/40 dark:text-yellow-400 dark:border-yellow-800/40' },
    { value: 'automation', label: 'Automation Opportunity', className: 'bg-teal-50 text-teal-700 border-teal-200/60 dark:bg-teal-950/40 dark:text-teal-400 dark:border-teal-800/40' },
]

export const dateAddedOptions = ['Today', 'Yesterday', 'Last 7 days', 'Last 30 days', 'Custom range']
export const lastContactedOptions = ['Never Contacted', 'Today', 'Last 7 days', 'Last 30 days', 'More than 30 days ago']

export const followUpItems = [
    { value: 'overdue', label: 'Overdue', dotClass: 'bg-red-500' },
    { value: 'due_today', label: 'Due Today', dotClass: 'bg-amber-400' },
    { value: 'due_this_week', label: 'Due This Week', dotClass: 'bg-blue-500' },
    { value: 'no_follow_up', label: 'No Follow-up', dotClass: 'bg-neutral-400' },
]

export const navItems: { key: string; label: string; Icon: React.ElementType }[] = [
    { key: 'all', label: 'All Filters', Icon: ListFilter },
    { key: 'status', label: 'Status', Icon: Circle },
    { key: 'priority', label: 'Priority', Icon: Flag },
    { key: 'source', label: 'Source', Icon: Link2 },
    { key: 'owner', label: 'Owner', Icon: User },
    { key: 'country', label: 'Country', Icon: Globe },
    { key: 'industry', label: 'Industry', Icon: Building2 },
    { key: 'tags', label: 'Tags', Icon: Tag },
    { key: 'dateAdded', label: 'Date Added', Icon: Calendar },
    { key: 'lastContacted', label: 'Last Contacted', Icon: Clock },
    { key: 'followUp', label: 'Follow-up', Icon: Bell },
]