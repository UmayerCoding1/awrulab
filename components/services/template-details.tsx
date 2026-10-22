"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Layers3,
  LayoutDashboard,
  LayoutGrid,
  LucideIcon,
  PanelsTopLeft,
  Rocket,
  Send,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import ClarityHero from "../ClarityHero";

interface ServiceType {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const templateServices: ServiceType[] = [
  {
    title: "SaaS Templates",
    description:
      "Complete starter kits with authentication, billing, database schemas, and dashboards ready for launch.",
    Icon: Layers3,
  },
  {
    title: "E-Commerce Templates",
    description:
      "Modern storefronts with product catalogs, shopping carts, filters, and Stripe checkout built-in.",
    Icon: ShoppingCart,
  },
  {
    title: "Landing Page Templates",
    description:
      "Conversion-optimized landing pages designed for high impact, fast loading, and product waitlists.",
    Icon: Send,
  },
  {
    title: "Dashboard & Admin Templates",
    description:
      "Feature-rich administrative control centers with charts, data tables, metrics, and user management.",
    Icon: LayoutDashboard,
  },
  {
    title: "Portfolio & Agency Templates",
    description:
      "Clean, visual-first templates for creative agencies, design studios, and freelance professionals.",
    Icon: BriefcaseBusiness,
  },
  {
    title: "CMS & Blog Templates",
    description:
      "SEO-optimized publishing themes with Markdown/MDX support, reading time, categories, and authors.",
    Icon: PanelsTopLeft,
  },
  {
    title: "Micro-SaaS Starter Kits",
    description:
      "Lightweight, focused boilerplates to build, validate, and monetize software ideas in record time.",
    Icon: Sparkles,
  },
  {
    title: "Booking & Directory Templates",
    description:
      "Listing platforms with location maps, search filters, detail modals, and appointment scheduling.",
    Icon: CalendarCheck,
  },
  {
    title: "Documentation & Wiki Templates",
    description:
      "Structured doc layouts with syntax-highlighted code blocks, sidebar search, and dark mode support.",
    Icon: BookOpen,
  },
  {
    title: "Corporate Business Templates",
    description:
      "Enterprise-grade templates with service showcases, team directories, case studies, and quote forms.",
    Icon: Building2,
  },
  {
    title: "Waitlist & Coming Soon Templates",
    description:
      "Viral referral waitlists and teaser pages with newsletter signup and countdown timers.",
    Icon: Rocket,
  },
  {
    title: "Mobile-Responsive UI Kits",
    description:
      "Composable component libraries and layout kits engineered with Tailwind CSS and Radix UI primitives.",
    Icon: LayoutGrid,
  },
];

const highlights = [
  {
    value: "10x",
    label: "Faster Launch",
    detail: "Skip weeks of foundational boilerplate and go live in days",
  },
  {
    value: "Next.js 15",
    label: "Modern Foundation",
    detail: "Built on App Router, React Server Components, and Tailwind v4",
  },
  {
    value: "100%",
    label: "TypeScript Strict",
    detail: "End-to-end type safety across components, props, and schemas",
  },
  {
    value: "Stripe",
    label: "Monetization Ready",
    detail: "Pre-configured payment webhooks, checkout flows, and customer portals",
  },
];

const workflow = [
  {
    step: "01",
    title: "Select Your Template",
    description:
      "Pick the architecture best aligned with your product roadmap and feature needs.",
  },
  {
    step: "02",
    title: "Configure & Rebrand",
    description:
      "Easily adjust colors, typography, logos, content, and environment variables.",
  },
  {
    step: "03",
    title: "Connect Services",
    description:
      "Plug in Supabase, Firebase, Stripe, Resend, or your existing backend APIs.",
  },
  {
    step: "04",
    title: "Deploy to Production",
    description:
      "Deploy with one click to Vercel, Netlify, or AWS with continuous integration.",
  },
];

export const TemplateDetails = ({ type }: { type: string }) => {
  return (
    <div className="w-full min-h-screen text-white dark:bg-neutral-950 dark:text-neutral-100 font-body">
      <ClarityHero color="bg-emerald-600 dark:bg-emerald-700">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-2xl px-2 py-1 rounded-full ">
              <span className="w-2 h-2 rounded-full bg-emerald-100 dark:bg-emerald-500 animate-pulse" />
              <span>Services / Templates</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight dark:text-white leading-[1.12] font-heading">
              Production-ready templates.
              <br />
              Built for instant scale.
            </h1>

            <p className="text-base sm:text-lg text-neutral-50 max-w-2xl text-left leading-relaxed pt-1">
              Launch your next startup, SaaS, or commercial client project faster with
              clean, modular, and meticulously crafted website and application templates.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/contact">
                <PrimaryButton showShadow>
                  <span>Request a Template</span>
                  <ArrowRight size={14} />
                </PrimaryButton>
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 h-12 text-sm font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-800 text-neutral-50 dark:text-neutral-50 transition-colors"
              >
                <span>View Live Work</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-start gap-3 p-6 rounded-2xl border border-white/30 dark:border-white/10 bg-white/30 dark:bg-white/5 backdrop-blur-2xl shadow-xl shadow-black/5 max-w-sm">
            <div className="flex items-center gap-2 text-white text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Commercial License</span>
            </div>
            <p className="text-xs text-white leading-relaxed">
              Full source code ownership, zero restrictive recurring seat fees, and
              unlimited customization flexibility.
            </p>
            <div className="w-full flex items-center justify-between text-[11px] text-white border-t border-white/60 dark:border-white/60 pt-3">
              <span>Dark / Light Mode</span>
              <span>Fully Responsive</span>
              <span>Figma Included</span>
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
                Template Categories & Kits
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Pre-engineered architectures for every software vertical and business model.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 w-fit">
              {templateServices.length} Collections
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templateServices.map((item, index) => {
              const Icon = item.Icon;
              return (
                <Link
                  href={`/contact?service=${type}&serviceCategory=${item.title}`}
                  key={index}
                  className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-lg dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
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
                    <span>Explore template</span>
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
              From Download to Deployment
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Clear setup guides, clean Git repositories, and streamlined configurations.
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
              <span>Custom Template Builds</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Need a tailored template or bespoke customization?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              We can adapt any template to match your brand style guidelines, add custom
              backend integrations, or build a proprietary starter for your agency.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link href="/contact">
              <PrimaryButton showShadow>
                <span>Customize a Template</span>
                <ArrowRight size={14} />
              </PrimaryButton>
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
};
