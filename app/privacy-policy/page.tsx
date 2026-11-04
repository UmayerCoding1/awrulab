"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
    ShieldCheck,
    Lock,
    Eye,
    UserCheck,
    Mail,
    Phone,
    MapPin,
    Clock,
    ArrowRight,
    Check,
    Copy,
    Printer,
    Search,
    ChevronRight,
    Calendar,
    CreditCard,
    Bot,
    AlertCircle,
    HelpCircle,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { cn } from "@/lib/utils";

interface PolicySection {
    id: string;
    title: string;
    category: string;
    summary: string;
}

const POLICY_SECTIONS: PolicySection[] = [
    {
        id: "introduction",
        title: "1. Introduction & Overview",
        category: "General",
        summary: "Scope of policy, legal identity of AwruLab, and digital agency principles.",
    },
    {
        id: "information-collected",
        title: "2. Information We Collect",
        category: "Data Collection",
        summary: "Client identities, guest visitor telemetry, bookings, and orders.",
    },
    {
        id: "collection-methods",
        title: "3. How We Collect Information",
        category: "Data Collection",
        summary: "Direct client submissions, automated visitor logs, and integrations.",
    },
    {
        id: "use-of-information",
        title: "4. How We Use Your Information",
        category: "Data Usage",
        summary: "Operating platforms, delivering software, scheduling, and invoicing.",
    },
    {
        id: "guest-tracking",
        title: "5. Guest Visitor Tracking & Sessions",
        category: "Tracking & Cookies",
        summary: "Anonymous visitor identification, session management, and account linking.",
    },
    {
        id: "cookies-storage",
        title: "6. Cookies and Browser Storage",
        category: "Tracking & Cookies",
        summary: "Essential session tokens, localStorage preferences, and cookie controls.",
    },
    {
        id: "authentication-security",
        title: "7. Authentication & Account Security",
        category: "Security",
        summary: "Passwordless magic links, secure cookie safeguards, and access controls.",
    },
    {
        id: "booking-management",
        title: "8. Booking & Appointment Management",
        category: "Services",
        summary: "Consultation scheduling, meeting slots, and regional timezones.",
    },
    {
        id: "payments-templates",
        title: "9. Payments & Template Purchases",
        category: "Services",
        summary: "Digital template checkout, order fulfillment, and third-party processors.",
    },
    {
        id: "ai-services",
        title: "10. AI Features & Client Data Boundaries",
        category: "AI & Innovation",
        summary: "Custom AI agents, LLM integrations, and confidentiality guarantees.",
    },
    {
        id: "third-party-services",
        title: "11. Third-Party Integrations & Providers",
        category: "Integrations",
        summary: "Email verification tooling, real-time notifications, and cloud hosting.",
    },
    {
        id: "data-sharing",
        title: "12. Data Sharing & Non-Sale Policy",
        category: "Governance",
        summary: "Zero sale of personal data, strictly limited operational disclosures.",
    },
    {
        id: "data-security-transfers",
        title: "13. Data Storage & International Transfers",
        category: "Security",
        summary: "Encrypted transmission, protected database infrastructure, and global nodes.",
    },
    {
        id: "data-retention",
        title: "14. Data Retention Schedules",
        category: "Governance",
        summary: "Account lifecycles, booking histories, and session expiration timeframes.",
    },
    {
        id: "privacy-rights",
        title: "15. Your Privacy Rights & Choices",
        category: "User Rights",
        summary: "Access, rectification, deletion, data export, and marketing opt-out.",
    },
    {
        id: "children-privacy",
        title: "16. Children's Privacy",
        category: "Governance",
        summary: "Strict prohibition for individuals under sixteen years of age.",
    },
    {
        id: "policy-changes",
        title: "17. Changes to This Privacy Policy",
        category: "Governance",
        summary: "Notification channels, revision histories, and periodic updates.",
    },
    {
        id: "contact-information",
        title: "18. Contact & Legal Inquiries",
        category: "General",
        summary: "Direct communication channels with the AwruLab data protection team.",
    },
];

export default function PrivacyPolicyPage() {
    const [activeSection, setActiveSection] = useState<string>("introduction");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [copiedSection, setCopiedSection] = useState<string | null>(null);

    const filteredSections = useMemo(() => {
        if (!searchQuery.trim()) return POLICY_SECTIONS;
        const query = searchQuery.toLowerCase();
        return POLICY_SECTIONS.filter(
            (sec) =>
                sec.title.toLowerCase().includes(query) ||
                sec.summary.toLowerCase().includes(query) ||
                sec.category.toLowerCase().includes(query)
        );
    }, [searchQuery]);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 180;
            for (let i = POLICY_SECTIONS.length - 1; i >= 0; i--) {
                const sectionEl = document.getElementById(POLICY_SECTIONS[i].id);
                if (sectionEl) {
                    const top = sectionEl.offsetTop;
                    if (scrollPosition >= top) {
                        setActiveSection(POLICY_SECTIONS[i].id);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        const yOffset = -90;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
        setActiveSection(id);
    };

    const copySectionLink = (id: string) => {
        const url = `${window.location.origin}/privacy-policy#${id}`;
        navigator.clipboard.writeText(url);
        setCopiedSection(id);
        setTimeout(() => setCopiedSection(null), 2000);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="w-full min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
            <div className="relative overflow-hidden border-b border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/20 pt-12 md:pt-20 pb-12 md:pb-16">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[320px] bg-primary/5 blur-[130px] pointer-events-none rounded-full" />
                <Container className="px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl space-y-5">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
                            <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse" />
                            <span>LEGAL / PRIVACY</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.12] font-body">
                            Privacy Policy
                        </h1>

                        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
                            At AwruLab, we design, build, and deploy high-performance web applications,
                            autonomous AI agents, workflow automations, and production-ready software templates.
                            This Privacy Policy clearly outlines how we collect, handle, protect, and process data
                            from website visitors, prospective partners, registered client workspaces, and template buyers.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-3 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                                <Calendar size={13} className="text-primary" />
                                <span>Last Updated: November 4, 2026</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                                <Clock size={13} className="text-primary" />
                                <span>Estimated Read: 8 minutes</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                                <ShieldCheck size={13} className="text-emerald-500" />
                                <span>Version 2.2 — Active</span>
                            </span>
                            <button
                                type="button"
                                onClick={handlePrint}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
                            >
                                <Printer size={13} />
                                <span>Print Policy</span>
                            </button>
                        </div>
                    </div>
                </Container>
            </div>

            <Container className="px-4 sm:px-6 lg:px-8 py-10 md:py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
                    <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                        <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-primary flex items-center justify-center">
                            <ShieldCheck size={18} />
                        </div>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-body">
                            Zero Data Selling
                        </h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            We never sell, rent, or trade your personal information or contact details to third-party data brokers or marketing lists.
                        </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                            <Eye size={18} />
                        </div>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-body">
                            Transparent Guest Tracking
                        </h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            Anonymous guest sessions preserve your cart and inquiries. You retain full freedom to disable non-essential tracking anytime.
                        </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                        <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center">
                            <Lock size={18} />
                        </div>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-body">
                            Passwordless & Secure
                        </h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            Single-use magic links prevent credential leaks. Short-lived tokens and secure session cookies safeguard authenticated portals.
                        </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                        <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                            <UserCheck size={18} />
                        </div>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-body">
                            Full Data Control
                        </h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            Easily review, correct, export, or request deletion of your information by contacting our privacy desk.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/50 backdrop-blur-sm p-4 sm:p-5 space-y-4">
                            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="space-y-0.5">
                                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white font-body">
                                        Table of Contents
                                    </h3>
                                    <p className="text-[11px] text-neutral-500">
                                        Jump directly to any section
                                    </p>
                                </div>
                                <span className="text-xs font-body text-neutral-400">
                                    {POLICY_SECTIONS.length} clauses
                                </span>
                            </div>

                            <div className="relative">
                                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Filter sections..."
                                    className="w-full h-8.5 pl-8.5 pr-3 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-hidden focus:ring-1 focus:ring-primary/40 focus:border-primary transition-all"
                                />
                            </div>

                            <nav className="max-h-[55vh] overflow-y-auto space-y-1 pr-1 scrollbar-thin scrollbar-thumb-neutral-200 dark:scrollbar-thumb-neutral-800">
                                {filteredSections.map((sec) => {
                                    const isActive = activeSection === sec.id;
                                    return (
                                        <button
                                            key={sec.id}
                                            type="button"
                                            onClick={() => scrollToSection(sec.id)}
                                            className={cn(
                                                "w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-between group cursor-pointer",
                                                isActive
                                                    ? "bg-primary text-white shadow-xs font-semibold"
                                                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                                            )}
                                        >
                                            <span className="truncate pr-2">{sec.title}</span>
                                            <ChevronRight
                                                size={12}
                                                className={cn(
                                                    "shrink-0 transition-transform",
                                                    isActive
                                                        ? "opacity-100 translate-x-0.5"
                                                        : "opacity-0 group-hover:opacity-100"
                                                )}
                                            />
                                        </button>
                                    );
                                })}
                                {filteredSections.length === 0 && (
                                    <p className="text-xs text-neutral-500 text-center py-4">
                                        No matching clauses found.
                                    </p>
                                )}
                            </nav>

                            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                                <div className="p-3 rounded-xl border border-primary/20 bg-primary/5 text-xs text-neutral-600 dark:text-neutral-400 space-y-1">
                                    <p className="font-semibold text-neutral-900 dark:text-white flex items-center gap-1.5">
                                        <HelpCircle size={13} className="text-primary" />
                                        <span>Have questions?</span>
                                    </p>
                                    <p className="text-[11px] leading-relaxed">
                                        Our compliance team responds within 24 hours to all privacy inquiries.
                                    </p>
                                    <a
                                        href="mailto:hello@awrulab.com"
                                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline pt-1"
                                    >
                                        <span>hello@awrulab.com</span>
                                        <ArrowRight size={11} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <main className="lg:col-span-8 space-y-16">
                        <section id="introduction" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 01
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        1. Introduction & Legal Identity
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("introduction")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "introduction" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    This Privacy Policy describes the policies and practices of{" "}
                                    <strong className="text-neutral-900 dark:text-white">AwruLab Inc.</strong> (&quot;AwruLab&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
                                    regarding the collection, processing, storage, disclosure, and protection of personal data when you visit our website,
                                    interact with our services, book consultations, purchase software templates, or access our client workspaces.
                                </p>
                                <p>
                                    AwruLab operates as a focused digital agency and software studio based in Bangladesh, maintaining distributed remote operations across
                                    San Francisco and Dhaka to serve global startups, enterprise teams, and digital founders. Our core engineering offerings include:
                                </p>
                                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <li>Custom full-stack web application engineering and scalable web platforms.</li>
                                    <li>Autonomous AI agent architecture, Retrieval-Augmented Generation (RAG) pipelines, and intelligent workflows.</li>
                                    <li>Enterprise workflow automation, multi-software CRM / ERP synchronization, and data pipelines.</li>
                                    <li>Pre-built, production-ready website templates, developer starter kits, and administrative consoles.</li>
                                </ul>
                                <p>
                                    By accessing or using our website and services, you acknowledge that you have read and understood this Privacy Policy.
                                    If you disagree with any terms described herein, please discontinue using our digital platforms immediately.
                                </p>
                            </div>
                        </section>

                        <section id="information-collected" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 02
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        2. Information We Collect
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("information-collected")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "information-collected" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    We only gather information strictly necessary to provide our digital engineering services, maintain secure account workspaces,
                                    deliver purchased templates, and communicate with you about your projects:
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                    <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                                        <h4 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                            <UserCheck size={14} className="text-primary" />
                                            <span>Account & Profile Data</span>
                                        </h4>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Full name, business email address, authorized access tier, country, avatar image reference, verification status, and login timestamps.
                                        </p>
                                    </div>

                                    <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                                        <h4 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                            <Calendar size={14} className="text-primary" />
                                            <span>Booking & Project Inquiries</span>
                                        </h4>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Client name, contact email, proposed project scope, requested service category, estimated budget range, requested meeting times, and consultation notes.
                                        </p>
                                    </div>

                                    <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                                        <h4 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                            <Eye size={14} className="text-primary" />
                                            <span>Guest Visitor & Telemetry</span>
                                        </h4>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            General device specifications, browser environment, page view sequences, service interactions, referring domains, and temporary guest session state.
                                        </p>
                                    </div>

                                    <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                                        <h4 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                            <CreditCard size={14} className="text-primary" />
                                            <span>Orders & Billing Records</span>
                                        </h4>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Order reference numbers, purchased template names, dollar amounts paid, and delivery confirmation. Raw payment cards are processed externally.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs text-neutral-600 dark:text-neutral-400 flex items-start gap-2.5">
                                    <AlertCircle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                                    <div>
                                        <strong className="text-neutral-900 dark:text-white">Financial Security Notice:</strong>{" "}
                                        AwruLab does not process or retain raw payment card primary account numbers (PAN), expiration dates, or CVV/CVC codes on its internal servers.
                                        All card transactions are passed directly to certified payment processors.
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section id="collection-methods" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 03
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        3. How We Collect Information
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("collection-methods")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "collection-methods" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>We collect data through three primary avenues:</p>
                                <div className="space-y-3 pt-1">
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                                            1. Information You Provide Directly
                                        </p>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Collected when you submit our contact form, book a consultation slot through the availability calendar, input your email for passwordless sign-in, purchase software templates on our payment page, or subscribe to our newsletter in the website footer.
                                        </p>
                                    </div>

                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                                            2. Automatically Collected Telemetry & Guest Logs
                                        </p>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Collected through browser requests, web server diagnostics, and functional cookies when you browse AwruLab pages, interact with template demos, or navigate between service categories.
                                        </p>
                                    </div>

                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                                            3. Operational Tooling & Cloud Integrations
                                        </p>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Collected via internal administrative automation pipelines for verification processing and real-time operational delivery notices.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section id="use-of-information" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 04
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        4. How We Use Your Information
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("use-of-information")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "use-of-information" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    AwruLab processes collected data exclusively for authentic, documented business and technical objectives:
                                </p>
                                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Service Delivery & Project Engineering:</strong>{" "}
                                            Analyzing client requirements, constructing custom web platforms, engineering autonomous AI systems, and synchronizing enterprise automations.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Consultation Coordination:</strong>{" "}
                                            Scheduling and confirming client discovery calls using our integrated calendar and managing appointment availability.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Authentication & Workspace Access:</strong>{" "}
                                            Generating cryptographic verification tokens, authenticating users into client portals, and enforcing authorization boundaries.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Fulfillment of Digital Products:</strong>{" "}
                                            Delivering template source code, digital repository access, software documentation, and license records following purchase.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Platform Health & Abuse Prevention:</strong>{" "}
                                            Monitoring infrastructure health, preventing malicious authentication attacks, and defending against abusive bot traffic.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Direct Communications:</strong>{" "}
                                            Responding to project quotes, providing technical customer support, and delivering our opt-in engineering newsletters (with one-click unsubscribe).
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section id="guest-tracking" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 05
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        5. Guest Visitor Tracking & Anonymous Sessions
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("guest-tracking")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "guest-tracking" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    When you visit the AwruLab website without being logged into an account, we may establish a temporary, anonymous visitor identity.
                                    This mechanism allows us to deliver seamless website functionality before you ever provide personal credentials.
                                </p>

                                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-3">
                                    <h4 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                                        How Anonymous Guest Tracking Works
                                    </h4>
                                    <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                                        <li>
                                            <strong className="text-neutral-900 dark:text-white">• Guest Identifier & Session Management:</strong>{" "}
                                            A pseudo-random session identifier is generated for anonymous visitors. This identifier does not contain your name, email, or real identity.
                                        </li>
                                        <li>
                                            <strong className="text-neutral-900 dark:text-white">• Interaction & Page View History:</strong>{" "}
                                            We log interactions such as service areas explored, template categories browsed, and meeting calendar interaction states.
                                        </li>
                                        <li>
                                            <strong className="text-neutral-900 dark:text-white">• Device & Technical Diagnostics:</strong>{" "}
                                            We log browser environment, operating system, and approximate country-level geographic location to optimize responsive layouts and timezone pre-selection.
                                        </li>
                                        <li>
                                            <strong className="text-neutral-900 dark:text-white">• Attribution & Referral Source:</strong>{" "}
                                            We record the referring domain or marketing campaign source that brought you to our platform.
                                        </li>
                                    </ul>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white font-body">
                                        Account Association Upon Authentication
                                    </h4>
                                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                        If an anonymous guest subsequently initiates a consultation request, submits a contact message, or signs into a client workspace via magic link,
                                        their pre-login guest session activity (such as their selected service inquiry or template interest) may be linked to their newly authenticated client profile.
                                        This association ensures that project scopes, form drafts, and inquiries are preserved rather than lost upon login.
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white font-body">
                                        Retention & User Control Over Guest Records
                                    </h4>
                                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                        Anonymous visitor logs that are never associated with a registered user or lead inquiry are automatically purged or aggregated into non-identifiable metrics after 60 to 90 days.
                                        You may prevent guest tracking at any time by configuring your web browser to block cookies or by clearing your browser storage before leaving the site.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section id="cookies-storage" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 06
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        6. Cookies and Browser Storage
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("cookies-storage")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "cookies-storage" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    We clearly distinguish between strictly essential storage tokens required for platform operation and optional client preferences:
                                </p>

                                <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                                    <table className="w-full text-left text-xs">
                                        <thead className="bg-neutral-100/70 dark:bg-neutral-900/70 text-neutral-900 dark:text-white font-semibold border-b border-neutral-200 dark:border-neutral-800">
                                            <tr>
                                                <th className="p-3">Storage Category</th>
                                                <th className="p-3">Type</th>
                                                <th className="p-3">Retention Window</th>
                                                <th className="p-3">Purpose & Implementation</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-neutral-600 dark:text-neutral-400">
                                            <tr>
                                                <td className="p-3 font-semibold text-neutral-900 dark:text-white">Active Session Access Token</td>
                                                <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-primary font-medium">Essential Cookie</span></td>
                                                <td className="p-3">Short-lived</td>
                                                <td className="p-3">httpOnly, secure token used to authenticate active API requests and protect client dashboard routes.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-semibold text-neutral-900 dark:text-white">Session Refresh Token</td>
                                                <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-primary font-medium">Essential Cookie</span></td>
                                                <td className="p-3">Standard Session</td>
                                                <td className="p-3">httpOnly, secure refresh token enabling continuous session maintenance without repeated logins.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-semibold text-neutral-900 dark:text-white">Workspace Authorization State</td>
                                                <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-primary font-medium">Essential Cookie</span></td>
                                                <td className="p-3">Standard Session</td>
                                                <td className="p-3">httpOnly security token used to verify authorization boundaries for user and administration areas.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-semibold text-neutral-900 dark:text-white">Interface Theme Preference</td>
                                                <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium">localStorage</span></td>
                                                <td className="p-3">Persistent</td>
                                                <td className="p-3">Stores your visual theme preference (Light, Dark, or System default) locally in your browser.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-semibold text-neutral-900 dark:text-white">Form & Service Filter Cache</td>
                                                <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium">localStorage</span></td>
                                                <td className="p-3">Persistent</td>
                                                <td className="p-3">Caches inquiry form selections and filter options locally for user convenience.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white font-body">
                                        Managing Cookie Preferences
                                    </h4>
                                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                        Essential cookies cannot be disabled if you wish to use authenticated client portals or dashboard workspaces.
                                        However, you can manage or delete all browser cookies and local storage directly through your browser settings.
                                        If you disable essential cookies, authentication features will be inaccessible.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section id="authentication-security" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 07
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        7. Authentication & Account Security
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("authentication-security")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "authentication-security" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    AwruLab employs a passwordless authentication model designed to eliminate common security vulnerabilities associated with reusable passwords, database breaches, and credential stuffing.
                                </p>
                                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Single-Use Magic Links:</strong>{" "}
                                            When authenticating, our backend transmits a short-lived cryptographic verification link to your verified email address. Links expire rapidly and become invalid immediately upon one-time verification.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">httpOnly & Secure Cookie Flags:</strong>{" "}
                                            Authentication tokens are stored exclusively in httpOnly cookies, preventing client-side scripts from reading or exfiltrating tokens via Cross-Site Scripting (XSS).
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                                        <span>
                                            <strong className="text-neutral-900 dark:text-white">Access Tier Isolation:</strong>{" "}
                                            Client and administrative routing layers are isolated through server-side authorization checks, ensuring client accounts cannot access internal administrative dashboards.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section id="booking-management" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 08
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        8. Booking & Appointment Management
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("booking-management")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "booking-management" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    When you schedule a discovery session or technical consultation through our availability calendar, appointment details are recorded securely in our managed backend databases.
                                </p>
                                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30 space-y-2 text-xs">
                                    <p className="font-semibold text-neutral-900 dark:text-white">
                                        Data Recorded for Every Scheduled Session:
                                    </p>
                                    <p className="text-neutral-500 dark:text-neutral-400">
                                        Client full name, verified email address, scheduled date, slot start and end times in UTC and local client timezone, meeting duration, appointment confirmation status, and optional project scope notes.
                                    </p>
                                </div>
                                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    Meeting information is solely used to organize consultation calls, send calendar invitations, and prepare technical feasibility assessments.
                                    We do not share your meeting notes or contact data with third-party marketers.
                                </p>
                            </div>
                        </section>

                        <section id="payments-templates" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 09
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        9. Payments & Digital Template Purchases
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("payments-templates")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "payments-templates" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    When you purchase website templates, SaaS starter kits, or developer licenses from our Template Store:
                                </p>
                                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <p>
                                        <strong className="text-neutral-900 dark:text-white">• Customer Details Collected:</strong> First name, last name, and email address for software license assignment, order receipt generation, and immediate digital repository access.
                                    </p>
                                    <p>
                                        <strong className="text-neutral-900 dark:text-white">• Payment Method Gateways:</strong> Payments may be handled through Credit Card, Stripe, or PayPal. Payment data is transmitted over encrypted TLS channels directly to certified gateways.
                                    </p>
                                    <p>
                                        <strong className="text-neutral-900 dark:text-white">• Transaction Ledger:</strong> AwruLab stores transaction metadata including your unique order reference code, template title, transaction amount in USD, payment confirmation status, and license timestamp for bookkeeping and tax compliance.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section id="ai-services" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 10
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        10. AI Features & Client Data Confidentiality
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("ai-services")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "ai-services" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    AwruLab builds specialized autonomous AI agents, LLM pipelines, and automated intelligence systems for clients.
                                    We enforce strict data privacy boundaries across all artificial intelligence projects:
                                </p>
                                <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2 text-xs">
                                    <div className="flex items-center gap-2 text-primary font-semibold">
                                        <Bot size={15} />
                                        <span>Strict AI Model Data Boundaries</span>
                                    </div>
                                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                        Client internal documents, confidential database schemas, proprietary business logic, and API credentials shared during custom AI agent development are never used to train public machine learning models.
                                        All model API interfaces are governed by strict zero-retention / non-training parameters.
                                    </p>
                                </div>
                                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    Any interactive AI demo features on our public website process user inputs strictly in real-time to generate instant demonstration responses and do not retain user prompt queries for third-party commercial exploitation.
                                </p>
                            </div>
                        </section>

                        <section id="third-party-services" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 11
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        11. Third-Party Integrations & Service Providers
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("third-party-services")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "third-party-services" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    To deliver reliable digital infrastructure, AwruLab integrates with trusted technical service providers:
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Verification & Delivery Automation</p>
                                        <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Utilized in our administrative pipelines to process verification workflows and lead synchronization securely.
                                        </p>
                                    </div>
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Real-Time Event Channels</p>
                                        <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Powers bi-directional real-time channels for in-app client dashboard notifications and system delivery updates.
                                        </p>
                                    </div>
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Managed Cloud & Database Hosts</p>
                                        <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Dedicated database clusters and application servers hosted within enterprise-grade secure data centers.
                                        </p>
                                    </div>
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Payment Gateways</p>
                                        <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                            Payment processing intermediaries (Stripe, PayPal, Card network processors) operating under strict PCI-DSS Level 1 compliance.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section id="data-sharing" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 12
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        12. Data Sharing & Non-Sale Policy
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("data-sharing")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "data-sharing" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    <strong className="text-neutral-900 dark:text-white">We do not sell personal data.</strong> AwruLab has never sold, rented, leased, or licensed client or visitor personal information to any third party for monetary or commercial consideration.
                                </p>
                                <p>We only disclose information under the following limited conditions:</p>
                                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <li>
                                        <strong className="text-neutral-900 dark:text-white">Authorized Sub-Processors:</strong> Hosting providers, database hosts, and transactional mail deliverers operating under confidentiality agreements.
                                    </li>
                                    <li>
                                        <strong className="text-neutral-900 dark:text-white">Legal & Regulatory Mandates:</strong> Where disclosure is required by law, court order, or valid governmental inquiry.
                                    </li>
                                    <li>
                                        <strong className="text-neutral-900 dark:text-white">Corporate Transitions:</strong> In the event of a merger, acquisition, reorganization, or sale of company assets, client accounts and data records will be transferred under equivalent privacy obligations.
                                    </li>
                                </ul>
                            </div>
                        </section>

                        <section id="data-security-transfers" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 13
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        13. Data Storage & International Transfers
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("data-security-transfers")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "data-security-transfers" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    AwruLab is headquartered in Bangladesh with remote engineering nodes in San Francisco and Dhaka, serving an international client base across North America, Europe, Asia, and worldwide.
                                </p>
                                <p>
                                    Consequently, information collected may be stored and processed on servers located outside your country of residence.
                                    When data is transferred across international borders, we implement robust technical safeguards:
                                </p>
                                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>TLS/HTTPS cryptographic encryption applied to all incoming and outgoing network data in transit.</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>Database-level protections, firewalls, and restricted network access controls for our storage clusters.</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                        <span>Restricted employee and contractor access based on the principle of least privilege.</span>
                                    </div>
                                </div>
                                <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-xs text-neutral-500 dark:text-neutral-400">
                                    While we adopt comprehensive industry safeguards, no method of digital transmission over the internet or cloud storage system can guarantee absolute invulnerability.
                                </div>
                            </div>
                        </section>

                        <section id="data-retention" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 14
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        14. Data Retention Schedules
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("data-retention")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "data-retention" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    We retain personal data only for as long as necessary to fulfill the purposes for which it was originally collected:
                                </p>

                                <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                                    <table className="w-full text-left text-xs">
                                        <thead className="bg-neutral-100/70 dark:bg-neutral-900/70 text-neutral-900 dark:text-white font-semibold border-b border-neutral-200 dark:border-neutral-800">
                                            <tr>
                                                <th className="p-3">Data Classification</th>
                                                <th className="p-3">Retention Window</th>
                                                <th className="p-3">Disposal Criterion</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-neutral-600 dark:text-neutral-400">
                                            <tr>
                                                <td className="p-3 font-medium text-neutral-900 dark:text-white">Active Client Account Profiles</td>
                                                <td className="p-3">Duration of active relationship</td>
                                                <td className="p-3">Permanently erased within 30 days upon verified account closure request.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-medium text-neutral-900 dark:text-white">Consultation & Booking Entries</td>
                                                <td className="p-3">24 Months</td>
                                                <td className="p-3">Maintained to verify historical project context and client relationship records.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-medium text-neutral-900 dark:text-white">Financial & Invoice Receipts</td>
                                                <td className="p-3">5 to 7 Years</td>
                                                <td className="p-3">Retained to comply with statutory accounting and tax record-keeping requirements.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-medium text-neutral-900 dark:text-white">Anonymous Guest Logs & Telemetry</td>
                                                <td className="p-3">60 to 90 Days</td>
                                                <td className="p-3">Automated cleanup and aggregation into non-identifiable traffic statistics.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-medium text-neutral-900 dark:text-white">Session Authentication Tokens</td>
                                                <td className="p-3">Limited Session Lifespan</td>
                                                <td className="p-3">Instant automatic expiration upon timeout or manual session logout.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>

                        <section id="privacy-rights" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 15
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        15. Your Privacy Rights & Choices
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("privacy-rights")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "privacy-rights" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    Regardless of your geographical location, AwruLab provides transparent controls over your personal data:
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Right of Access & Portability</p>
                                        <p className="text-neutral-500 dark:text-neutral-400">
                                            Request a machine-readable export of all personal information we maintain concerning your account and bookings.
                                        </p>
                                    </div>
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Right to Rectification</p>
                                        <p className="text-neutral-500 dark:text-neutral-400">
                                            Request corrections to inaccurate, incomplete, or outdated account and profile data at any time.
                                        </p>
                                    </div>
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Right to Erasure (&quot;Be Forgotten&quot;)</p>
                                        <p className="text-neutral-500 dark:text-neutral-400">
                                            Request permanent deletion of your account and personal data, subject to mandatory legal and tax record retention rules.
                                        </p>
                                    </div>
                                    <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                                        <p className="font-semibold text-neutral-900 dark:text-white">Right to Object & Opt-Out</p>
                                        <p className="text-neutral-500 dark:text-neutral-400">
                                            Unsubscribe immediately from non-essential newsletters and marketing messages via the footer link or email notice.
                                        </p>
                                    </div>
                                </div>

                                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 pt-2">
                                    To exercise any of these privacy rights, email our team at{" "}
                                    <a href="mailto:hello@awrulab.com" className="text-primary font-medium hover:underline">
                                        hello@awrulab.com
                                    </a>{" "}
                                    or{" "}
                                    <a href="mailto:awru.contact@gmail.com" className="text-primary font-medium hover:underline">
                                        awru.contact@gmail.com
                                    </a>
                                    . We verify requester identity to protect client accounts and respond within thirty (30) business days without fee.
                                </p>
                            </div>
                        </section>

                        <section id="children-privacy" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 16
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        16. Children&apos;s Privacy
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("children-privacy")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "children-privacy" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    AwruLab&apos;s website, development services, and software templates are tailored strictly for enterprise founders, professional developers, and business organizations.
                                    We do not knowingly collect, solicit, or maintain personal information from individuals under sixteen (16) years of age.
                                </p>
                                <p>
                                    If we discover that a minor under 16 has submitted personal data through our consultation forms or platform, we promptly delete such records from our databases.
                                    Parents or legal guardians who suspect their child has provided data may alert us at{" "}
                                    <a href="mailto:hello@awrulab.com" className="text-primary font-medium hover:underline">
                                        hello@awrulab.com
                                    </a>
                                    .
                                </p>
                            </div>
                        </section>

                        <section id="policy-changes" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 17
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        17. Changes to This Privacy Policy
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("policy-changes")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "policy-changes" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    We may periodically update this Privacy Policy to reflect modifications in our software architecture, new service offerings, or evolving legal frameworks.
                                </p>
                                <p>
                                    When revisions occur, we will update the &quot;Last Updated&quot; timestamp displayed at the top of this document.
                                    For significant architectural or policy adjustments that materially impact your privacy rights, we will provide conspicuous notice via our website banner or through direct email notification to registered workspace account holders.
                                </p>
                            </div>
                        </section>

                        <section id="contact-information" className="space-y-4 scroll-mt-24">
                            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                                <div className="inline-flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-body">
                                        Clause 18
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-body">
                                        18. Contact & Legal Inquiries
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copySectionLink("contact-information")}
                                    className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                    title="Copy link to this section"
                                    aria-label="Copy link to this section"
                                >
                                    {copiedSection === "contact-information" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                <p>
                                    If you have inquiries, feedback, or concerns regarding this Privacy Policy, our guest tracking practices, or wish to submit a data subject request, please reach out directly:
                                </p>

                                <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-4">
                                    <div className="space-y-1">
                                        <h4 className="text-base font-semibold text-neutral-900 dark:text-white font-body">
                                            AwruLab Legal & Data Privacy Office
                                        </h4>
                                        <p className="text-xs text-neutral-500">
                                            AwruLab Inc. — Engineering Studio & Digital Product Platform
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 flex items-center justify-center text-primary shrink-0">
                                                <Mail size={14} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-medium">Primary Email</p>
                                                <a href="mailto:hello@awrulab.com" className="font-semibold text-neutral-900 dark:text-white hover:text-primary transition-colors">
                                                    hello@awrulab.com
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 flex items-center justify-center text-primary shrink-0">
                                                <Mail size={14} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-medium">Secondary Contact</p>
                                                <a href="mailto:awru.contact@gmail.com" className="font-semibold text-neutral-900 dark:text-white hover:text-primary transition-colors">
                                                    awru.contact@gmail.com
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 flex items-center justify-center text-primary shrink-0">
                                                <Phone size={14} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-medium">Phone Support</p>
                                                <a href="tel:+8801864055582" className="font-semibold text-neutral-900 dark:text-white hover:text-primary transition-colors">
                                                    +880 1864-055582
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 flex items-center justify-center text-primary shrink-0">
                                                <MapPin size={14} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-medium">Operational Base</p>
                                                <p className="font-semibold text-neutral-900 dark:text-white">
                                                    Bangladesh • Worldwide Remote
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                                        <p className="text-xs text-neutral-500">
                                            Need custom terms or enterprise data processing agreements (DPA)?
                                        </p>
                                        <Link href="/contact">
                                            <PrimaryButton childBtnStyleClass="py-1.5 px-3.5 text-xs">
                                                <span>Contact Engineering Desk</span>
                                                <ArrowRight size={13} />
                                            </PrimaryButton>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </main>
                </div>
            </Container>
        </div>
    );
}
