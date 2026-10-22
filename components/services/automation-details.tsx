"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Cloud,
  Code2,
  Cog,
  Database,
  GitBranch,
  LucideIcon,
  Mail,
  PlugZap,
  ShoppingCart,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import ClarityHero from "../ClarityHero";

interface ServiceType {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const automationServices: ServiceType[] = [
  {
    title: "Process Automation",
    description:
      "Automate repetitive, rule-based operations across your company to eliminate human error and save hours.",
    Icon: Cog,
  },
  {
    title: "Third-Party Integrations",
    description:
      "Connect disparate SaaS platforms, apps, and internal databases into a single unified ecosystem.",
    Icon: PlugZap,
  },
  {
    title: "Workflow Optimization",
    description:
      "Analyze and re-engineer business processes to remove bottlenecks and maximize team velocity.",
    Icon: Workflow,
  },
  {
    title: "Data Sync & Pipelines",
    description:
      "Continuous real-time synchronization between CRM, analytics, inventory, and accounting software.",
    Icon: GitBranch,
  },
  {
    title: "Zapier & Make Automations",
    description:
      "Advanced scenario building using Zapier and Make (Integromat) with webhooks and branching logic.",
    Icon: Zap,
  },
  {
    title: "CRM & Lead Pipelines",
    description:
      "Automated lead capture, qualification scoring, CRM deal updating, and sales team assignments.",
    Icon: Users,
  },
  {
    title: "Email & Notification Systems",
    description:
      "Event-triggered transactional emails, SMS notifications, and Slack/Discord operational alerts.",
    Icon: Mail,
  },
  {
    title: "Custom Automation Scripts",
    description:
      "Tailored Python, Node.js, and Bash background scripts executing specialized operational routines.",
    Icon: Code2,
  },
  {
    title: "Database Sync & ETL",
    description:
      "Reliable extract, transform, and load data pipelines ensuring clean, consolidated data warehousing.",
    Icon: Database,
  },
  {
    title: "E-Commerce Order Automation",
    description:
      "Automated fulfillment dispatching, invoice generation, customer notifications, and stock updates.",
    Icon: ShoppingCart,
  },
  {
    title: "Cloud Infrastructure Webhooks",
    description:
      "Serverless webhooks and event listeners handling real-time asynchronous tasks reliably.",
    Icon: Cloud,
  },
  {
    title: "Automated Reporting & Analytics",
    description:
      "Scheduled business performance reports compiled and delivered to management automatically.",
    Icon: BarChart3,
  },
];

const highlights = [
  {
    value: "90%",
    label: "Manual Time Saved",
    detail: "Drastically reduce hours spent on manual data entry and spreadsheet copying",
  },
  {
    value: "< 1s",
    label: "Sync Latency",
    detail: "Instantaneous webhook event processing across all your connected SaaS tools",
  },
  {
    value: "99.99%",
    label: "Execution Reliability",
    detail: "Built-in automatic retry queues, exponential backoff, and failure alerts",
  },
  {
    value: "Zero Code",
    label: "To Full Code",
    detail: "From Make/n8n/Zapier to custom distributed serverless pipelines",
  },
];

const workflow = [
  {
    step: "01",
    title: "Workflow Audit",
    description:
      "We trace manual touchpoints, tool fragmentation, and latency bottlenecks in your operations.",
  },
  {
    step: "02",
    title: "Pipeline Architecture",
    description:
      "We design data transformation schemas, fallback logic, and credential security boundaries.",
  },
  {
    step: "03",
    title: "Build & Validation",
    description:
      "Integration testing against sandbox environments to verify edge cases and payload integrity.",
  },
  {
    step: "04",
    title: "Monitoring & Maintenance",
    description:
      "Deployment with real-time error alerts and proactive schema update management.",
  },
];

export const AutomationDetails = ({ type }: { type: string }) => {
  return (
    <div className="w-full min-h-screen text-white dark:bg-neutral-950 dark:text-neutral-100 font-body">
      <ClarityHero color="bg-amber-600 dark:bg-amber-700">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-2xl px-2 py-1 rounded-full ">
              <span className="w-2 h-2 rounded-full bg-amber-100 dark:bg-amber-500 animate-pulse" />
              <span>Services / Automation</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight dark:text-white leading-[1.12] font-heading">
              Intelligent automation.
              <br />
              Connected workflows.
            </h1>

            <p className="text-base sm:text-lg text-neutral-50 max-w-2xl text-left leading-relaxed pt-1">
              Eliminate repetitive manual busywork, connect disparate platforms, and
              scale your operational throughput seamlessly with robust automation pipelines.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/contact">
                <PrimaryButton showShadow>
                  <span>Automate Workflows</span>
                  <ArrowRight size={14} />
                </PrimaryButton>
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 h-12 text-sm font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-800 text-neutral-50 dark:text-neutral-50 transition-colors"
              >
                <span>View Integrations</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-start gap-3 p-6 rounded-2xl border border-white/30 dark:border-white/10 bg-white/30 dark:bg-white/5 backdrop-blur-2xl shadow-xl shadow-black/5 max-w-sm">
            <div className="flex items-center gap-2 text-white text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Continuous Execution</span>
            </div>
            <p className="text-xs text-white leading-relaxed">
              Resilient workflows with automatic retry mechanisms, webhook validation,
              and live logging dashboards.
            </p>
            <div className="w-full flex items-center justify-between text-[11px] text-white border-t border-white/60 dark:border-white/60 pt-3">
              <span>n8n & Make</span>
              <span>REST & GraphQL</span>
              <span>Python & Node</span>
            </div>
          </div>
        </header>
      </ClarityHero>
      <Container className="px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16 md:space-y-24">

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-5 sm:p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2"
            >
              <span className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 dark:text-white tracking-tight">
                {item.value}
              </span>
              <h3 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                {item.label}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                Automation Capabilities
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Custom engineering solutions connecting your data, team, and tools.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 w-fit">
              {automationServices.length} Core Workflows
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {automationServices.map((item, index) => {
              const Icon = item.Icon;
              return (
                <Link

href={`/contact?service=${type}&serviceCategory=${item.title}`}                key={index}
                  className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-lg dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                    <span>Explore solution</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-8">
          <div className="space-y-1 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Our Integration Blueprint
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Systematic development ensuring zero disruption to existing day-to-day operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflow.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/40 dark:bg-neutral-900/40 space-y-3"
              >
                <span className="text-xs font-mono font-bold text-primary">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="p-8 sm:p-12 rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-linear-to-b from-neutral-50 to-neutral-100/60 dark:from-neutral-900/60 dark:to-neutral-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <CheckCircle2 size={15} />
              <span>Connect Your Stack</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Ready to automate your operations end-to-end?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Tell us which tools and data sources you want connected. We will construct a
              custom integration plan to optimize your team&apos;s workflow.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link href="/contact">
              <PrimaryButton showShadow>
                <span>Automate Now</span>
                <ArrowRight size={14} />
              </PrimaryButton>
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
};
