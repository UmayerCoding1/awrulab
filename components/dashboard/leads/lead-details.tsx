'use client';
import { Lead, getStatusBoxColor, getStatusColor } from '@/lib/lead-mock-data';
import { Link as LinkIcon, Heart, Mail, MoreHorizontal, Phone, Code, Wallet, CalendarClock, StickyNote, Activity, User, Building2, MapPin, Clock, Globe, Pencil, UserPlus } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react';
import { formatBudget, getSourceBadge } from './lead-badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const TABS = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'notes', label: 'Notes', icon: StickyNote },
] as const;

type TabId = (typeof TABS)[number]['id'];

export const LeadDetails = ({ lead }: { lead: Lead }) => {
    const [favorite, setFavorite] = useState(lead.isFavorite ?? false);

    const lastActivity = lead.lastContactedAt
        ? new Date(lead.lastContactedAt).toLocaleDateString()
        : 'N/A';

    const handleFavorite = () => {
        setFavorite((prev) => !prev);
    };
    console.log(favorite);
    return (
        <div className="flex h-full bg-red-50 max-h-[calc(100vh-4rem)] bg-white">
            {/* Sidebar */}
            <aside className="w-100 shrink-0 border-r border-neutral-200 flex flex-col overflow-y-auto">
                {/* Brand header */}
                <div className="relative  px-4 pt-8 pb-6 flex flex-col items-center text-center border-b">
                    <button
                        type="button"
                        onClick={handleFavorite}
                        aria-label="Toggle favorite"
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors border border-neutral-200"
                    >
                        <Heart
                            className={`w-5 h-5 cursor-pointer transition-colors ${favorite
                                ? "fill-red-500 text-red-500"
                                : "text-muted-foreground"
                                }`}
                        />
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

            {/* Main panel */}
            <main className="flex-1 min-w-0 flex flex-col">
                {/* top bar */}
                <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-3.5 bg-white">
                     <div>
                        <span
                            className={cn(
                                'border px-3.5 py-1.5 text-xs rounded-full font-medium flex items-center gap-2',
                                getStatusColor(lead.status)
                            )}
                        >
                            <span
                                className={cn(
                                    'block w-2 h-2 rounded-full',
                                    getStatusBoxColor(lead.status)
                                )}
                            />
                            {lead.status}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            title="Connect lead"
                            aria-label="Connect lead"
                            className=" h-9 px-2 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center gap-2  transition-colors cursor-pointer"
                        >
                            <Mail className="w-4 h-4" />
                            <span className="font-medium text-sm">Connect lead</span>
                        </button>
                        <Link
                            href={lead.id ? `/dashboard/leads/${lead.id}/edit` : '#'}
                            title="Edit lead"
                            aria-label="Edit lead"
                            className="h-9 px-2 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                            <Pencil className="w-4 h-4" />
                            <span className="font-medium text-sm">Edit Lead</span>
                        </Link>
                        <button
                            type="button"
                            title="More options"
                            aria-label="More options"
                            className="w-9 h-9 rounded-lg border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-600 transition-colors cursor-pointer"
                        >
                            <MoreHorizontal className="w-4 h-4" />
                        </button>
                    </div>

                   
                </div>
            </main>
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

const ContactRow = ({icon,label,value,href}: { icon: React.ReactNode; label: string; value?: React.ReactNode; href?: string;}) => {
    if (!value) return null;
    return (
        <div className="flex items-start gap-2.5">
            <span className="w-7 h-7 rounded-lg border border-neutral-200 bg-neutral-50 flex items-center justify-center text-neutral-500 shrink-0 mt-0.5">
                {icon}
            </span>
            <div className="min-w-0 flex-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 block">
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
