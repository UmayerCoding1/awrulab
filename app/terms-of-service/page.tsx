"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Scale,
  Code2,
  CreditCard,
  HelpCircle,
  Check,
  Copy,
  Printer,
  Search,
  ChevronRight,
  ArrowRight,
  Clock,
  Calendar,
  Briefcase,
  Layers,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { cn } from "@/lib/utils";

interface TermsSection {
  id: string;
  title: string;
  category: string;
  summary: string;
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    id: "agreement",
    title: "1. Agreement to Terms",
    category: "General",
    summary: "Binding legal relationship between AwruLab Inc. and clients or visitors.",
  },
  {
    id: "services-scope",
    title: "2. Scope of Services & Template Store",
    category: "Services",
    summary: "Web engineering, AI agents, workflow automations, and pre-built templates.",
  },
  {
    id: "client-engagements",
    title: "3. Client Engagements & Statements of Work",
    category: "Engagements",
    summary: "Milestone-based delivery, project scopes, revisions, and sprint approvals.",
  },
  {
    id: "ip-ownership",
    title: "4. Intellectual Property & Code Ownership",
    category: "IP Rights",
    summary: "Ownership transfer of bespoke source code upon receipt of full payment.",
  },
  {
    id: "template-licenses",
    title: "5. Digital Template Store Licenses",
    category: "Templates",
    summary: "Commercial single-use and multi-use licenses for software starter kits.",
  },
  {
    id: "payment-terms",
    title: "6. Invoicing, Payments & Cancellation",
    category: "Billing",
    summary: "Deposit requirements, milestone installments, currency, and refund policies.",
  },
  {
    id: "client-obligations",
    title: "7. Client Responsibilities & Materials",
    category: "Engagements",
    summary: "Timely asset provision, feedback turnaround, and API credential access.",
  },
  {
    id: "warranty-support",
    title: "8. Warranties, Support & Bug-Fix Period",
    category: "Support",
    summary: "Post-launch warranty window, bug remediations, and ongoing maintenance.",
  },
  {
    id: "ai-services-terms",
    title: "9. AI Solutions & Model Boundaries",
    category: "AI & Data",
    summary: "Third-party LLM dependencies, prompt handling, and output validation.",
  },
  {
    id: "liability-limits",
    title: "10. Limitation of Liability",
    category: "Legal",
    summary: "Damage caps, indirect loss exclusions, and operational disclaimers.",
  },
  {
    id: "confidentiality",
    title: "11. Confidentiality & Non-Disclosure",
    category: "Legal",
    summary: "Mutual non-disclosure of proprietary trade secrets and technical roadmaps.",
  },
  {
    id: "termination",
    title: "12. Termination & Cancellation",
    category: "Legal",
    summary: "Termination conditions for cause or convenience and asset transition.",
  },
  {
    id: "governing-law",
    title: "13. Governing Law & Dispute Resolution",
    category: "Legal",
    summary: "Jurisdiction, negotiation procedures, and binding commercial arbitration.",
  },
  {
    id: "contact",
    title: "14. Contact & Legal Notices",
    category: "General",
    summary: "Official address and communications for formal contractual notices.",
  },
];

export default function TermsOfServicePage() {
  const [activeSection, setActiveSection] = useState<string>("agreement");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return TERMS_SECTIONS;
    const query = searchQuery.toLowerCase();
    return TERMS_SECTIONS.filter(
      (sec) =>
        sec.title.toLowerCase().includes(query) ||
        sec.summary.toLowerCase().includes(query) ||
        sec.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = TERMS_SECTIONS.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(TERMS_SECTIONS[i].id);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(TERMS_SECTIONS[i].id);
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
    const url = `${window.location.origin}/terms-of-service#${id}`;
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
              <span>LEGAL / AGREEMENT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.12] font-heading">
              Terms of Service
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
              These Terms of Service govern your commercial engagements, project consultations,
              and software template licenses with AwruLab Inc. We prioritize clear deliverables,
              transparent code ownership, and fair business partnerships.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <Calendar size={13} className="text-primary" />
                <span>Last Updated: November 4, 2026</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <Clock size={13} className="text-primary" />
                <span>Estimated Read: 10 minutes</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <Scale size={13} className="text-emerald-500" />
                <span>Version 2.1 — Active</span>
              </span>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
              >
                <Printer size={13} />
                <span>Print Agreement</span>
              </button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-primary flex items-center justify-center">
              <Code2 size={18} />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-heading">
              Full Code Ownership
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Upon complete invoice payment, you own 100% of the custom bespoke source code, database architectures, and assets we build for you.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Layers size={18} />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-heading">
              Commercial Template License
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Purchased Next.js software templates include royalty-free, perpetual rights to build and deploy commercial SaaS and web applications.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center">
              <CreditCard size={18} />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-heading">
              Milestone Transparency
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Custom engineering is delivered in agreed sprints with defined milestones. No unexpected bills, no hidden delivery fees.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-heading">
              Post-Launch Warranty
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Custom projects include a dedicated warranty bug-fixing window following production deployment to ensure system reliability.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/50 backdrop-blur-sm p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-white font-heading">
                    Table of Contents
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    Jump directly to any section
                  </p>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  {TERMS_SECTIONS.length} clauses
                </span>
              </div>

              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter clauses..."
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
                    <span>Contract Questions?</span>
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Have custom enterprise Master Service Agreement (MSA) requirements? Reach out to legal.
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
            <section id="agreement" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 01
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    1. Agreement to Terms
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("agreement")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "agreement" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  These Terms of Service constitute a legally binding agreement between you (&quot;Client&quot;, &quot;you&quot;, or &quot;your&quot;) and{" "}
                  <strong className="text-neutral-900 dark:text-white">AwruLab Inc.</strong> (&quot;AwruLab&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;),
                  governing your access to and use of our website, custom software engineering services, consultation scheduling tools, and digital software template store.
                </p>
                <p>
                  By visiting our website, booking an appointment, executing a Statement of Work (SOW), or purchasing software licenses from our Template Store, you confirm that you are at least eighteen (18) years old, possess full legal authority to enter into these terms, and agree to be bound by every provision stated herein.
                </p>
              </div>
            </section>

            <section id="services-scope" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 02
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    2. Scope of Services & Template Store
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("services-scope")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "services-scope" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  AwruLab provides two primary models of commercial delivery:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                    <h4 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Briefcase size={14} className="text-primary" />
                      <span>Custom Engineering Engagements</span>
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Bespoke web development, custom AI agent architecture, Retrieval-Augmented Generation (RAG) pipelines, and enterprise automation synchronization performed pursuant to formal project scopes.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                    <h4 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Layers size={14} className="text-primary" />
                      <span>Digital Template Store</span>
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Pre-built, production-ready Next.js website templates, developer starter kits, and administrative consoles licensed on an as-is commercial license basis.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="client-engagements" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 03
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    3. Client Engagements & Statements of Work
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("client-engagements")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "client-engagements" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  Custom engineering projects are executed under mutually agreed Statements of Work (SOW) or written service proposals outlining milestones, deliverables, project budgets, and timelines:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <li>
                    <strong className="text-neutral-900 dark:text-white">Iterative Sprints:</strong> Development proceeds in milestone sprints with regular staging reviews and client feedback checkpoints.
                  </li>
                  <li>
                    <strong className="text-neutral-900 dark:text-white">Scope Changes:</strong> Any requested functionality or design modification outside the original SOW will be evaluated as a formal change request with adjusted timelines and fees.
                  </li>
                  <li>
                    <strong className="text-neutral-900 dark:text-white">Milestone Sign-Off:</strong> Deliverables submitted for review are deemed approved unless written feedback is provided within five (5) business days.
                  </li>
                </ul>
              </div>
            </section>

            <section id="ip-ownership" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 04
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    4. Intellectual Property & Code Ownership
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("ip-ownership")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "ip-ownership" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2 text-xs">
                  <p className="font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                    <Code2 size={15} className="text-primary" />
                    <span>Total Client Ownership of Custom Deliverables</span>
                  </p>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Upon full and final payment of all project invoices, AwruLab assigns to the Client all right, title, and interest in and to the custom source code, UI designs, database models, and documentation created specifically for the project.
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <strong className="text-neutral-900 dark:text-white">Pre-Existing Tools & Open Source:</strong> AwruLab retains rights to its pre-existing internal libraries, developer utility scripts, boilerplates, and open-source packages (e.g., Next.js, React, Tailwind CSS), which are licensed to Client on a perpetual, royalty-free basis to run and maintain the project.
                </p>
              </div>
            </section>

            <section id="template-licenses" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 05
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    5. Digital Template Store Licenses
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("template-licenses")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "template-licenses" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  Purchases of software templates from our Template Store are subject to software license terms:
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Permitted Commercial Use:</strong> You receive a non-exclusive, perpetual, worldwide license to modify the source code and deploy commercial web applications, SaaS platforms, or client websites.
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Strict Non-Redistribution Rule:</strong> You may not re-license, sublicense, resell, or distribute the raw template source files, UI component kits, or design files as standalone downloadable products.
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Single End-Product Limitation:</strong> Standard template licenses grant deployment rights for a single commercial end product unless an extended or agency multi-project license is explicitly acquired.
                  </p>
                </div>
              </div>
            </section>

            <section id="payment-terms" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 06
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    6. Invoicing, Payments & Cancellation
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("payment-terms")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "payment-terms" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <li>
                    <strong className="text-neutral-900 dark:text-white">Custom Engagements:</strong> Unless specified otherwise in the SOW, custom projects require a non-refundable commencement deposit (typically 30–50%), with remaining payments tied to agreed sprint milestones.
                  </li>
                  <li>
                    <strong className="text-neutral-900 dark:text-white">Payment Methods:</strong> Invoices are payable in USD or BDT via bank transfer, credit card, Stripe, or PayPal within fourteen (14) calendar days of invoice issuance.
                  </li>
                  <li>
                    <strong className="text-neutral-900 dark:text-white">Digital Template Store Purchases:</strong> Software templates are one-time payments delivered immediately upon successful transaction. Due to the irrevocable nature of digital code delivery, template purchases are non-refundable once files or repository invites have been accessed.
                  </li>
                </ul>
              </div>
            </section>

            <section id="client-obligations" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 07
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    7. Client Responsibilities & Materials
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("client-obligations")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "client-obligations" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  To ensure smooth project delivery, Client agrees to:
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Asset Provision:</strong> Supply required brand assets, copy, graphic media, and third-party API credentials promptly.
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Feedback Cycles:</strong> Designate a single primary point of contact for sprint sign-offs and consolidated feedback.
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Third-Party Account Costs:</strong> Maintain active subscriptions for necessary third-party cloud hosting, databases, and AI model provider API keys.
                  </p>
                </div>
              </div>
            </section>

            <section id="warranty-support" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 08
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    8. Warranties, Support & Bug-Fix Period
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("warranty-support")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "warranty-support" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  All custom engineering projects include a complimentary thirty (30) day warranty period commencing upon production launch:
                </p>
                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2 text-xs">
                  <p className="font-semibold text-neutral-900 dark:text-white">
                    Warranty Scope:
                  </p>
                  <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    AwruLab warrants that custom deliverables will substantially conform to the specifications in the SOW.
                    During the warranty window, AwruLab will correct verifiable bugs or functional regressions at zero additional charge.
                    Warranty does not cover defects caused by third-party API changes, external infrastructure outages, or modifications made by third parties.
                  </p>
                </div>
              </div>
            </section>

            <section id="ai-services-terms" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 09
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    9. AI Solutions & Model Boundaries
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("ai-services-terms")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "ai-services-terms" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  When AwruLab builds custom autonomous AI agents, LLM pipelines, or RAG systems:
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Probabilistic Output Nature:</strong> Large Language Models are probabilistic systems. While AwruLab engineers robust prompt safeguards, validation layers, and evaluations, we cannot guarantee 100% deterministic or hallucination-free outputs from third-party foundation models.
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Third-Party Model Reliability:</strong> Performance, latency, and availability of AI features depend on external AI model providers (e.g. OpenAI, Anthropic, Google). AwruLab is not liable for provider API outages or policy shifts.
                  </p>
                </div>
              </div>
            </section>

            <section id="liability-limits" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 10
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    10. Limitation of Liability
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("liability-limits")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "liability-limits" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  To the maximum extent permitted by applicable law:
                </p>
                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                  <p>
                    Neither party shall be liable for indirect, incidental, special, consequential, or punitive damages, including loss of profits, business revenue, goodwill, or operating data.
                  </p>
                  <p>
                    AwruLab&apos;s total aggregate liability arising out of any engagement shall not exceed the total fees paid by Client to AwruLab for the specific project deliverable giving rise to liability during the preceding twelve (12) month period.
                  </p>
                </div>
              </div>
            </section>

            <section id="confidentiality" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 11
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    11. Confidentiality & Non-Disclosure
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("confidentiality")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "confidentiality" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  Both AwruLab and the Client agree to safeguard confidential information, business processes, software schemas, and commercial strategies shared during the engagement. Neither party will disclose proprietary materials without prior written consent, except where required by law.
                </p>
              </div>
            </section>

            <section id="termination" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 12
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    12. Termination & Cancellation
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("termination")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "termination" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  Either party may terminate a project engagement upon fourteen (14) days written notice if the other party breaches a material term of these Terms or the applicable SOW and fails to cure such breach within the notice window.
                  Upon termination, Client shall pay for all work satisfactorily completed up to the effective termination date.
                </p>
              </div>
            </section>

            <section id="governing-law" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 13
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    13. Governing Law & Dispute Resolution
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("governing-law")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "governing-law" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  These Terms and any dispute arising out of or related to our commercial engagements shall be governed by and construed in accordance with the laws of Bangladesh, without regard to conflict of law principles.
                  The parties agree to attempt in good faith to resolve any dispute through informal executive discussions for at least thirty (30) days prior to initiating formal arbitration or legal action.
                </p>
              </div>
            </section>

            <section id="contact" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                    Clause 14
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                    14. Contact & Legal Notices
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => copySectionLink("contact")}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Copy link to this section"
                  aria-label="Copy link to this section"
                >
                  {copiedSection === "contact" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  For formal legal correspondence, contractual inquiries, or custom enterprise agreements:
                </p>

                <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-base font-semibold text-neutral-900 dark:text-white font-heading">
                      AwruLab Legal & Contracting Desk
                    </h4>
                    <p className="text-xs text-neutral-500">
                      AwruLab Inc. — Engineering Studio & Digital Product Platform
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 flex items-center justify-center text-primary shrink-0">
                        <FileText size={14} />
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-medium">Contract Inquiries</p>
                        <a href="mailto:hello@awrulab.com" className="font-semibold text-neutral-900 dark:text-white hover:text-primary transition-colors">
                          hello@awrulab.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 flex items-center justify-center text-primary shrink-0">
                        <Scale size={14} />
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-medium">Secondary Contact</p>
                        <a href="mailto:awru.contact@gmail.com" className="font-semibold text-neutral-900 dark:text-white hover:text-primary transition-colors">
                          awru.contact@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-neutral-500">
                      Need to negotiate a custom Master Services Agreement (MSA) or statement of work?
                    </p>
                    <Link href="/contact">
                      <PrimaryButton childBtnStyleClass="py-1.5 px-3.5 text-xs">
                        <span>Initiate Project Consultation</span>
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
