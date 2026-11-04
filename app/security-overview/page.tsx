"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Server,
  KeyRound,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Printer,
  Calendar,
  Clock,
  ChevronRight,
  Bot,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { cn } from "@/lib/utils";

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: "Cryptographic Protection",
    description: "End-to-end TLS 1.3 encryption in transit and AES-256 encrypted storage for managed database volumes.",
  },
  {
    icon: Bot,
    title: "Isolated AI Governance",
    description: "Zero model-training guarantee with external LLM providers. Client data and prompts remain strictly private.",
  },
  {
    icon: KeyRound,
    title: "Passwordless Authentication",
    description: "Single-use cryptographic magic links eliminate credential stuffing, weak passwords, and database leak risks.",
  },
  {
    icon: Server,
    title: "Tiered Network Defense",
    description: "Edge application proxies, automated DDoS mitigation, and continuous infrastructure health monitoring.",
  },
];

const SECURITY_SECTIONS = [
  {
    id: "application-security",
    title: "1. Application Security",
    badge: "Core Architecture",
  },
  {
    id: "ai-data-security",
    title: "2. AI & Model Data Privacy",
    badge: "AI Engineering",
  },
  {
    id: "cloud-infrastructure",
    title: "3. Cloud & Infrastructure Defense",
    badge: "DevOps & Cloud",
  },
  {
    id: "client-code-ip",
    title: "4. Client Code & Repository Isolation",
    badge: "Delivery Integrity",
  },
  {
    id: "incident-response",
    title: "5. Incident Response & Resilience",
    badge: "Operations",
  },
  {
    id: "vulnerability-disclosure",
    title: "6. Responsible Vulnerability Disclosure",
    badge: "Community",
  },
];

export default function SecurityOverviewPage() {
  const [activeSection, setActiveSection] = useState<string>("application-security");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const yOffset = -90;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
    setActiveSection(id);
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
              <span>TRUST & SECURITY / ASSURANCE</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.12] font-heading">
              Security Overview
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
              At AwruLab, security and data confidentiality are architectural fundamentals,
              not afterthoughts. Discover how we protect custom enterprise web platforms,
              client proprietary codebases, autonomous AI pipelines, and digital template stores.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <Calendar size={13} className="text-primary" />
                <span>Last Updated: November 4, 2026</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <ShieldCheck size={13} className="text-emerald-500" />
                <span>Posture: Enterprise Grade</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <Clock size={13} className="text-primary" />
                <span>Security Response SLA: &lt;24h</span>
              </span>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
              >
                <Printer size={13} />
                <span>Print Document</span>
              </button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {SECURITY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-primary flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-heading">
                  {pillar.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/50 backdrop-blur-sm p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-white font-heading">
                    Security Architecture
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    Defensive frameworks & safeguards
                  </p>
                </div>
              </div>

              <nav className="space-y-1">
                {SECURITY_SECTIONS.map((sec) => {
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
              </nav>

              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                <div className="p-3 rounded-xl border border-primary/20 bg-primary/5 text-xs text-neutral-600 dark:text-neutral-400 space-y-1">
                  <p className="font-semibold text-neutral-900 dark:text-white flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-primary" />
                    <span>Security Incident Desk</span>
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Direct channel for security disclosures and compliance inquiries.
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
            <section id="application-security" className="space-y-4 scroll-mt-24">
              <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                  Section 01
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading mt-2">
                  1. Application Security
                </h2>
              </div>

              <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  Our software applications and Next.js digital platforms are engineered according to OWASP Top 10 guidelines and secure coding principles:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                  <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1.5">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                      <KeyRound size={14} className="text-primary" />
                      <span>Passwordless Magic Link Verification</span>
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Eliminates stored password hashes, brute-force vulnerabilities, and credential re-use risks through short-lived cryptographic email links.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1.5">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                      <Lock size={14} className="text-primary" />
                      <span>httpOnly, Secure Cookies</span>
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Session tokens and authorization state are safeguarded in httpOnly, SameSite-restricted cookies inaccessible to client-side JavaScript.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1.5">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                      <ShieldCheck size={14} className="text-primary" />
                      <span>Server-Side Authorization</span>
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Strict role-based access control (RBAC) enforced on edge middleware and server route handlers, preventing privilege escalation.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1.5">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                      <EyeOff size={14} className="text-primary" />
                      <span>Input Sanitization & CSRF Defenses</span>
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      All consultation forms, template checkouts, and API payloads undergo strict schema validation to mitigate injection and forgery vectors.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="ai-data-security" className="space-y-4 scroll-mt-24">
              <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                  Section 02
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading mt-2">
                  2. AI & Model Data Privacy
                </h2>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  As an agency specializing in autonomous AI agents and intelligent workflows, we recognize that client proprietary business logic and training corpora require exceptional protection:
                </p>

                <div className="p-5 rounded-xl border border-primary/20 bg-primary/5 space-y-3 text-xs">
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <Bot size={16} />
                    <span>Zero Model-Training Commitments</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    AwruLab exclusively provisions foundational model APIs under enterprise agreements where commercial inputs and client prompts are never retained or utilized to train external public LLMs.
                  </p>
                  <ul className="space-y-1.5 text-neutral-600 dark:text-neutral-400 list-disc pl-4">
                    <li>Client vector databases and embeddings are isolated in single-tenant or strictly partitioned namespaces.</li>
                    <li>API credentials for AI services are injected securely via server environment variables, never exposed in client bundles.</li>
                    <li>Autonomous agents operate under strict permission boundaries, limiting database queries and external tool invocations to least privilege.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="cloud-infrastructure" className="space-y-4 scroll-mt-24">
              <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                  Section 03
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading mt-2">
                  3. Cloud & Infrastructure Defense
                </h2>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  Our server topology and database services are hosted in tier-3 compliant cloud data facilities:
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-emerald-500 mt-1 shrink-0" />
                    <span>
                      <strong className="text-neutral-900 dark:text-white">Encrypted Database Storage:</strong> Client appointment records, consultation scopes, and platform databases are encrypted at rest using AES-256 with automated snapshot backups.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-emerald-500 mt-1 shrink-0" />
                    <span>
                      <strong className="text-neutral-900 dark:text-white">DDoS & Edge Firewall:</strong> Global Content Delivery Networks (CDN) provide edge filtering, automated rate limiting, and volumetric DDoS mitigation.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-emerald-500 mt-1 shrink-0" />
                    <span>
                      <strong className="text-neutral-900 dark:text-white">Continuous Uptime & Socket Health:</strong> Real-time WebSocket channels and API services are monitored with automated health-check endpoints.
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section id="client-code-ip" className="space-y-4 scroll-mt-24">
              <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                  Section 04
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading mt-2">
                  4. Client Code & Repository Isolation
                </h2>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  When engineering custom solutions for startups and enterprises:
                </p>
                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Private GitHub Repositories:</strong> Bespoke source code is stored exclusively in private enterprise GitHub organizations with branch protection rules and mandatory multi-factor authentication (MFA) for engineers.
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Zero Code Leakage:</strong> Client proprietary IP is strictly isolated. Code developed under bespoke SOW agreements is never merged into public software templates or reused across competing client projects.
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">• Non-Disclosure Agreements (NDAs):</strong> We routinely execute mutual NDAs prior to reviewing technical documentation, proprietary data, or product roadmaps.
                  </p>
                </div>
              </div>
            </section>

            <section id="incident-response" className="space-y-4 scroll-mt-24">
              <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                  Section 05
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading mt-2">
                  5. Incident Response & Resilience
                </h2>
              </div>

              <div className="space-y-3.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  AwruLab maintains a tested incident management procedure to rapidly detect, triage, contain, and remediate operational or security anomalies:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                  <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                    <p className="font-semibold text-neutral-900 dark:text-white">Detection & Alert</p>
                    <p className="text-neutral-500 dark:text-neutral-400">Automated alerting triggers on unusual traffic spikes, failed login bursts, or service degradations.</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                    <p className="font-semibold text-neutral-900 dark:text-white">Containment & Patch</p>
                    <p className="text-neutral-500 dark:text-neutral-400">Immediate hotfix deployment pipelines enable emergency dependency patching within hours.</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-1">
                    <p className="font-semibold text-neutral-900 dark:text-white">Client Notification</p>
                    <p className="text-neutral-500 dark:text-neutral-400">Transparent reporting to affected partners in the unlikely event of data impact within 48 hours.</p>
                  </div>
                </div>
              </div>
            </section>

            <section id="vulnerability-disclosure" className="space-y-4 scroll-mt-24">
              <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono">
                  Section 06
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading mt-2">
                  6. Responsible Vulnerability Disclosure
                </h2>
              </div>

              <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  We welcome reports from independent security researchers and white-hat specialists.
                  If you believe you have discovered a potential vulnerability in our public platforms or templates:
                </p>

                <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-3 text-xs">
                  <p className="font-semibold text-neutral-900 dark:text-white">
                    Reporting Guidelines:
                  </p>
                  <ul className="space-y-1.5 text-neutral-600 dark:text-neutral-400 list-disc pl-4">
                    <li>Submit details privately to <a href="mailto:hello@awrulab.com" className="text-primary font-medium hover:underline">hello@awrulab.com</a> with steps to reproduce.</li>
                    <li>Refrain from accessing, modifying, or destroying private client or user data.</li>
                    <li>Allow our engineering team reasonable time to validate and patch the issue before making any public disclosure.</li>
                  </ul>
                  <p className="text-neutral-500 pt-1">
                    We commit to acknowledging received reports within twenty-four (24) business hours.
                  </p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </Container>
    </div>
  );
}
