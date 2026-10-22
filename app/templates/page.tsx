"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ClarityHero from "@/components/ClarityHero";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import {
  templatesData,
  templateCategories,
  TemplateCategory,
} from "@/lib/templates-data";
import { cn } from "@/lib/utils";

const valueProps = [
  {
    icon: Zap,
    title: "Instant Setup",
    description: "Clone, run install, and deploy to Vercel or AWS in under five minutes.",
  },
  {
    icon: Layers,
    title: "Next.js 15 & React 19",
    description: "Built on App Router with Server Components and the new Tailwind CSS v4.",
  },
  {
    icon: ShieldCheck,
    title: "Commercial Friendly",
    description: "100% source code ownership with unlimited personal and commercial use.",
  },
  {
    icon: Rocket,
    title: "Speed Optimized",
    description: "Near-perfect Google Lighthouse scores and Core Web Vitals out of the box.",
  },
];

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<TemplateCategory>("All");

  const filteredTemplates =
    selectedCategory === "All"
      ? templatesData
      : templatesData.filter((item) => item.category === selectedCategory);

  const featuredTemplates = templatesData.filter((item) => item.featured);

  const scrollToGrid = () => {
    const el = document.getElementById("templates-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen text-white dark:bg-neutral-950 dark:text-neutral-100 font-body">
      <ClarityHero color="bg-emerald-600 dark:bg-emerald-700">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-2xl px-2 py-1 rounded-full ">
              <span className="w-2 h-2 rounded-full bg-emerald-100 dark:bg-emerald-500 animate-pulse" />
              <span>Next.js & React Templates</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight dark:text-white leading-[1.12] font-heading">
              Production-ready templates.
              <br />
              Built to launch faster.
            </h1>

            <p className="text-base sm:text-lg text-neutral-50 max-w-2xl text-left leading-relaxed pt-1">
              Kickstart your next startup, SaaS, or client project with our curated
              collection of clean, high-performance web templates designed for instant
              deployment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button onClick={scrollToGrid} type="button">
                <PrimaryButton showShadow>
                  <span>Browse Templates</span>
                  <ArrowRight size={14} />
                </PrimaryButton>
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 h-12 text-sm font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-800 text-neutral-50 dark:text-neutral-50 transition-colors"
              >
                <span>Request Custom Template</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-start gap-3 p-6 rounded-2xl border border-white/30 dark:border-white/10 bg-white/30 dark:bg-white/5 backdrop-blur-2xl shadow-xl shadow-black/5 max-w-sm">
            <div className="flex items-center gap-2 text-white text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Production Standards</span>
            </div>
            <p className="text-xs text-white leading-relaxed">
              Every template comes with complete source code, fully typed models,
              responsive breakpoints, and production build readiness.
            </p>
            <div className="w-full flex items-center justify-between text-[11px] text-white border-t border-white/60 dark:border-white/60 pt-3">
              <span>Next.js 15 Ready</span>
              <span>Tailwind CSS v4</span>
              <span>TypeScript Strict</span>
            </div>
          </div>
        </header>
      </ClarityHero>

      <Container className="px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16 md:space-y-24 text-neutral-900 dark:text-neutral-100">
        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                Featured Templates
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                Top rated boilerplates and architectural starters ready for deployment.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
              Popular Choice
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTemplates.slice(0, 3).map((template) => (
              <div
                key={template.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 overflow-hidden hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-xl dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <Image
                    src={template.image}
                    alt={template.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {template.badge && (
                    <div className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500 text-white shadow-md">
                      {template.badge}
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        {template.category}
                      </span>
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">
                        {template.price}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
                      {template.title}
                    </h3>

                    <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                    <div className="flex flex-wrap gap-1.5">
                      {template.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href="/contact"
                        className="flex-1 text-center py-2 px-3 rounded-lg text-xs font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 transition-opacity"
                      >
                        Get Template
                      </Link>
                      <Link
                        href="/contact"
                        className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        aria-label="Preview Template"
                      >
                        <ExternalLink size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="templates-grid" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                All Templates
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                Browse our complete suite of software starters and UI kits.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 w-fit">
              {templateCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "px-3.5 py-1 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer",
                      isActive
                        ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-xs"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-neutral-800/60",
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredTemplates.map((template) => (
                <motion.div
                  key={template.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="group relative flex flex-col justify-between h-full rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 overflow-hidden hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-xl dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                      <Image
                        src={template.image}
                        alt={template.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      {template.badge && (
                        <div className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500 text-white shadow-md">
                          {template.badge}
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            {template.category}
                          </span>
                          <span className="text-sm font-bold text-neutral-900 dark:text-white">
                            {template.price}
                          </span>
                        </div>

                        <h3 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
                          {template.title}
                        </h3>

                        <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                          {template.description}
                        </p>
                      </div>

                      <div className="space-y-4 pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                        <div className="flex flex-wrap gap-1.5">
                          {template.tech.map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <Link
                            href="/contact"
                            className="flex-1 text-center py-2 px-3 rounded-lg text-xs font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 transition-opacity"
                          >
                            Get Template
                          </Link>
                          <Link
                            href="/contact"
                            className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            aria-label="Preview Template"
                          >
                            <ExternalLink size={15} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="space-y-8">
          <div className="space-y-1 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Why Choose Our Templates
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              Engineered with production hygiene, strict typing, and commercial-grade structure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map((prop, idx) => {
              const Icon = prop.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="p-8 sm:p-12 rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-linear-to-b from-neutral-50 to-neutral-100/60 dark:from-neutral-900/60 dark:to-neutral-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <CheckCircle2 size={15} />
              <span>Tailored Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Need a bespoke template tailored to your brand?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              We build custom design systems, internal company templates, and tailored
              web applications aligned with your exact roadmap.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link href="/contact">
              <PrimaryButton showShadow>
                <span>Request Custom Build</span>
                <ArrowRight size={14} />
              </PrimaryButton>
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
