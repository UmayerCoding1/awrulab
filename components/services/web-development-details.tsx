"use client";

import React from "react";
import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Globe,
  LayoutDashboard,
  LucideIcon,
  PanelsTopLeft,
  Plug,
  Send,
  ShoppingCart,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import ClarityHero from "../ClarityHero";

interface ServiceType {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const services: ServiceType[] = [
  {
    title: "Custom Websites",
    description:
      "Bespoke, high-converting websites crafted to showcase your brand identity and drive business growth.",
    Icon: Globe,
  },
  {
    title: "E-Commerce Stores",
    description:
      "Robust online stores with smooth checkout flows, inventory tracking, and payment gateway integrations.",
    Icon: ShoppingCart,
  },
  {
    title: "Web Applications",
    description:
      "Full-stack cloud applications built with high scalability, modern architectures, and reactive interfaces.",
    Icon: AppWindow,
  },
  {
    title: "API Development",
    description:
      "Secure, well-documented RESTful and GraphQL APIs engineered for fast response times and reliability.",
    Icon: Code2,
  },
  {
    title: "Landing Pages",
    description:
      "Ultra-fast, conversion-focused landing pages optimized for marketing campaigns and product launches.",
    Icon: Send,
  },
  {
    title: "Business Websites",
    description:
      "Professional corporate websites that establish authority, generate inquiries, and build brand credibility.",
    Icon: Building2,
  },
  {
    title: "Portfolio Websites",
    description:
      "Sleek and interactive portfolios for creators, studios, and agencies to exhibit their best work.",
    Icon: BriefcaseBusiness,
  },
  {
    title: "CMS Development",
    description:
      "Flexible content management setups with headless CMS integrations for seamless content editing.",
    Icon: PanelsTopLeft,
  },
  {
    title: "Booking & Reservation Systems",
    description:
      "Automated scheduling, appointment calendar booking, and payment processing systems.",
    Icon: CalendarCheck,
  },
  {
    title: "Dashboard & Admin Panels",
    description:
      "Comprehensive data visualization dashboards, analytics portals, and administrative management tools.",
    Icon: LayoutDashboard,
  },
  {
    title: "Third-Party API Integration",
    description:
      "Seamless connection of external services, CRM systems, payment gateways, and messaging platforms.",
    Icon: Plug,
  },
  {
    title: "Website Maintenance",
    description:
      "Ongoing security updates, speed audits, uptime monitoring, and proactive technical support.",
    Icon: Wrench,
  },
];

const highlights = [
  {
    value: "99.9%",
    label: "Uptime & Reliability",
    detail: "High-availability deployment architecture on cloud infrastructure",
  },
  {
    value: "100",
    label: "PageSpeed Focus",
    detail: "Optimized Core Web Vitals for maximum SEO ranking and conversion",
  },
  {
    value: "100%",
    label: "Responsive & Accessible",
    detail:
      "Flawless user experience across mobile, tablet, and ultra-wide screens",
  },
  {
    value: "Modern",
    label: "Cutting-Edge Stack",
    detail:
      "Next.js, TypeScript, Tailwind CSS, and scalable serverless backends",
  },
];

const workflow = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "We unpack your business requirements, define user journeys, and establish technical architecture.",
  },
  {
    step: "02",
    title: "UI/UX & Prototyping",
    description:
      "High-fidelity responsive designs and interactive prototypes tailored to your brand identity.",
  },
  {
    step: "03",
    title: "Full-Stack Development",
    description:
      "Clean, modular, and type-safe code written with performance and security at the core.",
  },
  {
    step: "04",
    title: "Testing & Launch",
    description:
      "Rigorous quality assurance, cross-browser verification, SEO optimization, and zero-downtime deployment.",
  },
];

export const WebDevelopmentDetails = ({ type }: { type: string }) => {
  return (
    <div className="w-full min-h-screen text-white dark:bg-neutral-950 dark:text-neutral-100 font-body">
      <ClarityHero color="bg-blue-600 dark:bg-blue-700">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-2xl px-2 py-1 rounded-full ">
              <span className="w-2 h-2 rounded-full bg-blue-100 dark:bg-blue-500 animate-pulse" />
              <span>Services / Web Development</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight dark:text-white leading-[1.12] font-heading">
              Scalable web products.
              <br />
              Engineered to perform.
            </h1>

            <p className="text-base sm:text-lg text-neutral-50 max-w-2xl text-left leading-relaxed pt-1">
              We design, build, and optimize high-impact websites and web
              applications tailored to your business objectives, delivering
              lightning-fast speeds, bulletproof reliability, and intuitive user
              experiences.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/contact">
                <PrimaryButton showShadow>
                  <span>Start a Project</span>
                  <ArrowRight size={14} />
                </PrimaryButton>
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 h-12 text-sm font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-800 text-neutral-50 dark:text-neutral-50 transition-colors"
              >
                <span>View Recent Work</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-start gap-3 p-6 rounded-2xl border border-white/30 dark:border-white/10 bg-white/30 dark:bg-white/5 backdrop-blur-2xl shadow-xl shadow-black/5 max-w-sm">
            <div className="flex items-center gap-2 text-white text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Full-Cycle Development</span>
            </div>
            <p className="text-xs text-white leading-relaxed">
              Every project comes with production-ready Next.js code, responsive
              layouts, technical SEO setup, and scalable cloud hosting
              configurations.
            </p>
            <div className="w-full flex items-center justify-between text-[11px] text-white border-t border-white/60 dark:border-white/60 pt-3">
              <span>Next.js 15 Ready</span>
              <span>TypeScript Strict</span>
              <span>Zero Bloat</span>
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
                Web Development Services
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Comprehensive engineering capabilities tailored to your exact
                scope.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 w-fit">
              {services.length} Specialized Offerings
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, index) => {
              const Icon = item.Icon;
              return (
                <Link
                  href={`/contact?service=${type}&serviceCategory=${item.title}`}
                  key={index}
                  className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-lg dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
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
              Our Development Process
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              A transparent, structured methodology from first conversation to
              deployment.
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
              <span>Ready to Build</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Let&apos;s build your next web application together.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Tell us about your project goals and requirements. We will provide
              a detailed technical roadmap and timeline.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link href="/contact">
              <PrimaryButton showShadow>
                <span>Get Started</span>
                <ArrowRight size={14} />
              </PrimaryButton>
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
};
