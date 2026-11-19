'use client';
import { Lead, getStatusBoxColor, getStatusColor } from '@/lib/lead-mock-data';
import {
    Link as LinkIcon,
    Heart,
    Mail,
    MoreHorizontal,
    Phone,
    Code,
    CalendarClock,
    StickyNote,
    Activity,
    Building2,
    MapPin,
    Clock,
    Globe,
    Pencil,
    ArrowUp,
    CircleDollarSign,
    Star,
    MessageSquare,
    Calendar,
    Share2,
    Send,
    X,
    Wallet,
} from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react';
import { formatBudget, formatDate, getSourceBadge } from './lead-badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import axiosInstance, { ApiResponse } from '@/lib/axios';
import { useToast } from '@/provider/toster-provider';

const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'activity', label: 'Activity' },
    { id: 'notes', label: 'Notes' },
    { id: 'social', label: 'Social Profiles' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" />
    </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);

const getPriorityCardConfig = (priority?: string) => {
    switch (priority?.toUpperCase()) {
        case 'HIGH':
            return {
                bg: 'bg-rose-50 text-rose-500',
                label: 'High',
            };
        case 'MEDIUM':
            return {
                bg: 'bg-amber-50 text-amber-500',
                label: 'Medium',
            };
        case 'LOW':
            return {
                bg: 'bg-neutral-100 text-neutral-500',
                label: 'Low',
            };
        default:
            return {
                bg: 'bg-rose-50 text-rose-500',
                label: priority ? priority.charAt(0).toUpperCase() + priority.slice(1).toLowerCase() : 'N/A',
            };
    }
};

export const LeadDetails = ({ lead }: { lead: Lead }) => {
    const [favorite, setFavorite] = useState(lead.isFavorite ?? false);
    const [activeTab, setActiveTab] = useState<TabId>('overview');
    const [loading, setLoading] = useState(false);
    const {showToast} = useToast();
    const lastActivity = lead.lastContactedAt
        ? new Date(lead.lastContactedAt).toLocaleDateString()
        : 'N/A';


    const handleFavorite = async() => {
        try {
            setLoading(true);
            const res:ApiResponse = await axiosInstance.patch(`/leads/${lead.id}`, {
                isFavorite: !favorite,
            });
           if(res.success) {
            showToast({
                title: 'Success',
                subTitle: 'Lead favorite status updated successfully',
                variant: 'success',
                duration: 2000,
            });
            setFavorite((prev) => !prev);
           }
        } catch (error) {
            showToast({
                title: 'Error',
                subTitle: 'Failed to update lead favorite status',
                variant: 'error',
                duration: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    const priorityConfig = getPriorityCardConfig(lead.priority);

    return (
        <div className="flex flex-col h-full max-h-[calc(100vh-4rem)] bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs">


            <div className="flex flex-1 min-h-0 overflow-hidden">
                <aside className="w-100 shrink-0 border-r border-neutral-200 flex flex-col overflow-y-auto">
                    {/* Brand header */}
                    <div className="relative  px-4 pt-8 pb-6 flex flex-col items-center text-center border-b">
                        <button
                            type="button"
                            onClick={handleFavorite}
                            aria-label="Toggle favorite"
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors border border-neutral-200"
                        >
                            {loading ? (
                                <div className="w-5 h-5 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                            ) : (
                                <Heart
                                    className={`w-5 h-5 cursor-pointer transition-colors ${favorite
                                        ? "fill-red-500 text-red-500"
                                        : "text-muted-foreground"
                                        }`}
                                />
                            )}
                        </button>

                        <Image
                            src={lead?.avatar || '/placeholder.svg'}
                            alt={lead?.name ?? 'Profile'}
                            width={96}
                            height={96}
                            className="rounded-full w-24 h-24 object-cover ring-4 ring-primary/40"
                        />

                        <h2 className="mt-3 text-xl font-semibold leading-tight">{lead?.name}</h2>
                        <p className="mt-1 text-xs  flex items-center gap-1">
                            <CalendarClock className="w-3.5 h-3.5" />
                            Last activity: {lastActivity}
                        </p>

                        {/* Actions */}
                        <div className="flex gap-2 mt-4">
                            <Link
                                href={`mailto:${lead?.email}`}
                                aria-label="Email"
                                className="w-10 h-10 rounded-lg bg-primary hover:bg-primary/90 text-white flex items-center justify-center transition-colors"
                            >
                                <Mail className="w-5 h-5" />
                            </Link>
                            <Link
                                href={`tel:${lead?.phone}`}
                                aria-label="Call"
                                className="w-10 h-10 rounded-lg bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition-colors"
                            >
                                <Phone className="w-5 h-5" />
                            </Link>
                            <button
                                type="button"
                                aria-label="More"
                                className="w-10 h-10 rounded-lg border hover:bg-neutral-100 cursor-pointer flex items-center justify-center transition-colors"
                            >
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Quick stats */}
                    <div className="p-4 flex items-center justify-between gap-2 border-b">
                        <StatRow icon={<Wallet className="w-4 h-4" />} label="Budget">
                            <span className="text-sm font-semibold text-neutral-900">
                                {Number(lead.budget) > 0 ? formatBudget(lead.budget, lead.currency) : 'N/A'}
                            </span>
                        </StatRow>
                        <StatRow icon={<Code className="w-4 h-4 " />} label="Service">
                            <span className="text-xs font-semibold text-neutral-900">{lead.service}</span>
                        </StatRow>
                        <StatRow icon={<LinkIcon className="w-4 h-4" />} label="Source">
                            {getSourceBadge(lead.source)}
                        </StatRow>
                    </div>

                    <div className="p-4 order-b space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                            Contact Information
                        </h3>
                        <div className="space-y-3">
                            {lead.email && (
                                <ContactRow
                                    icon={<Mail className="w-3.5 h-3.5" />}
                                    label="Email"
                                    value={lead.email}
                                    href={`mailto:${lead.email}`}
                                />
                            )}
                            {lead.phone && (
                                <ContactRow
                                    icon={<Phone className="w-3.5 h-3.5" />}
                                    label="Phone"
                                    value={lead.phone}
                                    href={`tel:${lead.phone}`}
                                />
                            )}
                            {lead.company && (
                                <ContactRow
                                    icon={<Building2 className="w-3.5 h-3.5" />}
                                    label="Company"
                                    value={lead.company}
                                />
                            )}
                            {(lead.address || lead.city || lead.country) && (
                                <ContactRow
                                    icon={<MapPin className="w-3.5 h-3.5" />}
                                    label="Location"
                                    value={
                                        <div className="space-y-0.5">
                                            {lead.address && <p>{lead.address}</p>}
                                            {(lead.city || lead.country || lead.zipcode) && (
                                                <p className="text-neutral-500">
                                                    {[lead.city, lead.country, lead.zipcode ? String(lead.zipcode) : ''].filter(Boolean).join(', ')}
                                                </p>
                                            )}
                                        </div>
                                    }
                                />
                            )}
                            {lead.timezone && (
                                <ContactRow
                                    icon={<Clock className="w-3.5 h-3.5" />}
                                    label="Timezone"
                                    value={lead.timezone}
                                />
                            )}
                        </div>
                    </div>
                </aside>

                <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-white">
                    <div className="flex items-center justify-between border-b border-neutral-200 px-6 bg-white shrink-0">
                        <div className="flex items-center gap-6">
                            {TABS.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={cn(
                                            'relative py-3.5 text-xs font-medium transition-colors cursor-pointer',
                                            isActive
                                                ? 'text-primary font-semibold'
                                                : 'text-neutral-500 hover:text-neutral-900'
                                        )}
                                    >
                                        {tab.label}
                                        {isActive && (
                                            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex items-center gap-2 py-2.5">
                            <Link
                                href={lead.email ? `mailto:${lead.email}` : '#'}
                                title="Contact lead"
                                aria-label="Contact lead"
                                className="h-8 px-3 rounded-lg border border-neutral-200 hover:bg-neutral-50 flex items-center justify-center gap-1.5 text-neutral-700 transition-colors text-xs font-medium"
                            >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Contact Lead</span>
                            </Link>
                            <Link
                                href={lead.id ? `/dashboard/leads/${lead.id}/edit` : '#'}
                                title="Edit lead"
                                aria-label="Edit lead"
                                className="h-8 px-3 rounded-lg border border-neutral-200 hover:bg-neutral-50 flex items-center justify-center gap-1.5 text-neutral-700 transition-colors text-xs font-medium"
                            >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Edit Lead</span>
                            </Link>
                            <button
                                type="button"
                                title="More options"
                                aria-label="More options"
                                className="w-8 h-8 rounded-lg border border-neutral-200 hover:bg-neutral-50 flex items-center justify-center text-neutral-600 transition-colors cursor-pointer"
                            >
                                <MoreHorizontal className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-4">
                        {activeTab === 'overview' && (
                            <>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-neutral-100 bg-neutral-50/70">
                                        <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 ring-4 ring-blue-100" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-neutral-500">Status</p>
                                            <p className="text-sm font-semibold text-neutral-900 capitalize truncate">
                                                {lead.status ? lead.status.toLowerCase().replace('_', ' ') : 'N/A'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-neutral-100 bg-neutral-50/70">
                                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', priorityConfig.bg)}>
                                            <ArrowUp className="w-4 h-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-neutral-500">Priority</p>
                                            <p className="text-sm font-semibold text-neutral-900 capitalize truncate">
                                                {priorityConfig.label}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-neutral-100 bg-neutral-50/70">
                                        <div className="w-9 h-9 rounded-xl bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                                            <CircleDollarSign className="w-4 h-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-neutral-500">Currency</p>
                                            <p className="text-sm font-semibold text-neutral-900 uppercase truncate">
                                                {lead.currency || 'USD'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-neutral-100 bg-neutral-50/70">
                                        <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                                            <Star className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-neutral-500">Is Favorite</p>
                                            <p className="text-sm font-semibold text-neutral-900 truncate">
                                                {lead.isFavorite ? 'Yes' : 'No'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-neutral-100 bg-neutral-50/60 p-5 space-y-3.5">
                                    <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                                        <MessageSquare className="w-4 h-4 text-neutral-700" />
                                        <span>Project Requirements</span>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-xs font-semibold text-neutral-900 mb-1">Message</p>
                                            <p className="text-xs text-neutral-600 leading-relaxed">
                                                {lead.message || 'No project message provided.'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-neutral-900 mb-1">Notes</p>
                                            <p className="text-xs text-neutral-600 leading-relaxed">
                                                {lead.notes || 'No notes available.'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-neutral-100 bg-neutral-50/60 p-5 space-y-3.5">
                                    <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                                        <Calendar className="w-4 h-4 text-neutral-700" />
                                        <span>Follow-up & Assignment</span>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <div>
                                            <p className="text-xs font-medium text-neutral-500 mb-1.5">Assigned To</p>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-neutral-200 overflow-hidden shrink-0 flex items-center justify-center text-[10px] font-semibold text-neutral-700">
                                                    {lead.assignedTo ? lead.assignedTo.charAt(0).toUpperCase() : 'U'}
                                                </div>
                                                <span className="text-xs font-medium text-neutral-900 truncate">
                                                    {lead.assignedTo || 'Admin User'}
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-neutral-500 mb-1.5">Last Contacted</p>
                                            <div className="flex items-center gap-1.5 text-xs text-neutral-900 font-medium">
                                                <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                                                <span>{formatDate(lead.lastContactedAt ?? null) || 'Nov 12, 2026'}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-neutral-500 mb-1.5">Next Follow-up</p>
                                            <div className="flex items-center gap-1.5 text-xs text-neutral-900 font-medium">
                                                <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                                                <span>{formatDate(lead.nextFollowUpAt ?? null) || 'Nov 18, 2026'}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-neutral-500 mb-1.5">Favorite</p>
                                            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                                                <Star className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
                                                <span>{lead.isFavorite ? 'Yes' : 'No'}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-neutral-100 bg-neutral-50/60 p-5 space-y-3.5">
                                    <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                                        <Share2 className="w-4 h-4 text-neutral-700" />
                                        <span>Social Profiles</span>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {lead.facebook ? (
                                            <Link
                                                href={lead.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                            >
                                                <FacebookIcon className="w-4 h-4 text-[#1877F2]" />
                                                <span>Facebook</span>
                                            </Link>
                                        ) : (
                                            <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                                <FacebookIcon className="w-4 h-4 text-[#1877F2]/40" />
                                                <span>Facebook</span>
                                            </div>
                                        )}

                                        {lead.instagram ? (
                                            <Link
                                                href={lead.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                            >
                                                <InstagramIcon className="w-4 h-4 text-[#E4405F]" />
                                                <span>Instagram</span>
                                            </Link>
                                        ) : (
                                            <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                                <InstagramIcon className="w-4 h-4 text-[#E4405F]/40" />
                                                <span>Instagram</span>
                                            </div>
                                        )}

                                        {lead.twitter ? (
                                            <Link
                                                href={lead.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                            >
                                                <TwitterIcon className="w-4 h-4 text-[#1DA1F2]" />
                                                <span>Twitter</span>
                                            </Link>
                                        ) : (
                                            <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                                <TwitterIcon className="w-4 h-4 text-[#1DA1F2]/40" />
                                                <span>Twitter</span>
                                            </div>
                                        )}

                                        {lead.linkden ? (
                                            <Link
                                                href={lead.linkden}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                            >
                                                <LinkedinIcon className="w-4 h-4 text-[#0A66C2]" />
                                                <span>LinkedIn</span>
                                            </Link>
                                        ) : (
                                            <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                                <LinkedinIcon className="w-4 h-4 text-[#0A66C2]/40" />
                                                <span>LinkedIn</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'activity' && (
                            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/60 p-5 space-y-3.5">
                                <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                                    <Activity className="w-4 h-4 text-neutral-700" />
                                    <span>Lead Activity Timeline</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-neutral-100">
                                        <CalendarClock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                        <div className="text-xs">
                                            <p className="font-semibold text-neutral-900">Last Contacted</p>
                                            <p className="text-neutral-500 mt-0.5">{formatDate(lead.lastContactedAt ?? null) || 'No contact date recorded'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-neutral-100">
                                        <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                        <div className="text-xs">
                                            <p className="font-semibold text-neutral-900">Next Scheduled Follow-up</p>
                                            <p className="text-neutral-500 mt-0.5">{formatDate(lead.nextFollowUpAt ?? null) || 'No follow-up scheduled'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-neutral-100">
                                        <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                        <div className="text-xs">
                                            <p className="font-semibold text-neutral-900">Lead Created</p>
                                            <p className="text-neutral-500 mt-0.5">{formatDate(lead.createdAt ?? null) || 'Nov 10, 2026'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notes' && (
                            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/60 p-5 space-y-3.5">
                                <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                                    <StickyNote className="w-4 h-4 text-neutral-700" />
                                    <span>Lead Notes & Inquiries</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="p-4 rounded-xl bg-white border border-neutral-100">
                                        <p className="text-xs font-semibold text-neutral-900 mb-1">Client Message</p>
                                        <p className="text-xs text-neutral-600 leading-relaxed">{lead.message || 'No message provided.'}</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-white border border-neutral-100">
                                        <p className="text-xs font-semibold text-neutral-900 mb-1">Internal Notes</p>
                                        <p className="text-xs text-neutral-600 leading-relaxed">{lead.notes || 'No internal notes added.'}</p>
                                    </div>
                                    {lead.metaDescription && (
                                        <div className="p-4 rounded-xl bg-white border border-neutral-100">
                                            <p className="text-xs font-semibold text-neutral-900 mb-1">Bio / Headline</p>
                                            <p className="text-xs text-neutral-600 leading-relaxed">{lead.metaDescription}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'social' && (
                            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/60 p-5 space-y-3.5">
                                <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                                    <Share2 className="w-4 h-4 text-neutral-700" />
                                    <span>Social Profiles</span>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {lead.facebook ? (
                                        <Link
                                            href={lead.facebook}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                        >
                                            <FacebookIcon className="w-4 h-4 text-[#1877F2]" />
                                            <span>Facebook</span>
                                        </Link>
                                    ) : (
                                        <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                            <FacebookIcon className="w-4 h-4 text-[#1877F2]/40" />
                                            <span>Facebook</span>
                                        </div>
                                    )}

                                    {lead.instagram ? (
                                        <Link
                                            href={lead.instagram}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                        >
                                            <InstagramIcon className="w-4 h-4 text-[#E4405F]" />
                                            <span>Instagram</span>
                                        </Link>
                                    ) : (
                                        <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                            <InstagramIcon className="w-4 h-4 text-[#E4405F]/40" />
                                            <span>Instagram</span>
                                        </div>
                                    )}

                                    {lead.twitter ? (
                                        <Link
                                            href={lead.twitter}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                        >
                                            <TwitterIcon className="w-4 h-4 text-[#1DA1F2]" />
                                            <span>Twitter</span>
                                        </Link>
                                    ) : (
                                        <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                            <TwitterIcon className="w-4 h-4 text-[#1DA1F2]/40" />
                                            <span>Twitter</span>
                                        </div>
                                    )}

                                    {lead.linkden ? (
                                        <Link
                                            href={lead.linkden}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors shadow-2xs"
                                        >
                                            <LinkedinIcon className="w-4 h-4 text-[#0A66C2]" />
                                            <span>LinkedIn</span>
                                        </Link>
                                    ) : (
                                        <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-200/60 bg-white text-xs font-medium text-neutral-400">
                                            <LinkedinIcon className="w-4 h-4 text-[#0A66C2]/40" />
                                            <span>LinkedIn</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between border-t border-neutral-200 px-6 py-3.5 bg-white shrink-0">
                        <div className="flex items-center gap-2 text-xs text-neutral-500">
                            <Clock className="w-3.5 h-3.5 text-neutral-400" />
                            <span>Created: {formatDate(lead.createdAt ?? null) || 'Nov 10, 2026'}</span>
                            <span>•</span>
                            <span>Updated: {formatDate(lead.updatedAt ?? null) || 'Nov 14, 2026'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Link
                                href="/dashboard/leads"
                                className="px-4 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 text-xs font-medium text-neutral-700 transition-colors"
                            >
                                Close
                            </Link>
                            <Link
                                href={lead.email ? `mailto:${lead.email}` : '#'}
                                className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-medium flex items-center gap-2 transition-colors"
                            >
                                <Send className="w-3.5 h-3.5" />
                                <span>Contact Lead</span>
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};




const StatRow = ({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) => (
    <div className="flex flex-col items-center justify-between gap- rounded-xl border border-neutral-200 bg-white px-3 py-1">
        <div className="">{children}</div>
        <div className="flex items-center gap-2 text-neutral-500 text-xs font-medium">
            {label}
            <span className="w-7 h-7 rounded-md flex items-center justify-center">{icon}</span>
        </div>

    </div>
);

const ContactRow = ({
    icon,
    label,
    value,
    href,
}: {
    icon: React.ReactNode;
    label: string;
    value?: React.ReactNode;
    href?: string;
}) => {
    if (!value) return null;
    return (
        <div className="flex items-start gap-2.5">
            <span className="w-7 h-7 rounded-lg border border-neutral-200 bg-neutral-50 flex items-center justify-center text-neutral-500 shrink-0 mt-0.5">
                {icon}
            </span>
            <div className="min-w-0 flex-1">
                <span className="text-[10px] font-medium text-neutral-400 block">
                    {label}
                </span>
                {href ? (
                    <Link
                        href={href}
                        className="text-xs font-medium text-neutral-900 hover:text-primary transition-colors truncate block"
                    >
                        {value}
                    </Link>
                ) : (
                    <div className="text-xs font-medium text-neutral-900 break-words">
                        {value}
                    </div>
                )}
            </div>
        </div>
    );
};