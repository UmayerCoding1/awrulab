"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  Code2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { TechnologyIconMarque } from "@/components/TechnologyIconMarque";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "3+", label: "Years of Experience" },
  { value: "4", label: "Core Services" },
];

const values = [
  {
    Icon: Zap,
    title: "Speed Without Compromise",
    description:
      "We ship fast and iterate with precision. No bloated processes, no unnecessary meetings — just focused execution that delivers.",
  },
  {
    Icon: CheckCircle2,
    title: "Quality First, Always",
    description:
      "Every component, every API endpoint, every deployment is held to a high standard before it ever reaches production.",
  },
  {
    Icon: Clock,
    title: "Radical Transparency",
    description:
      "You always know exactly where your project stands. Clear timelines, milestone-based progress updates, and honest communication.",
  },
  {
    Icon: Sparkles,
    title: "Built for Growth",
    description:
      "We architect with tomorrow in mind. Scalable infrastructure, modular codebases, and systems designed to grow with your business.",
  },
];

const services = [
  {
    Icon: Globe,
    title: "Web Development",
    description:
      "Next.js websites, SaaS platforms, e-commerce stores, and custom web apps.",
    href: "/services/web-development",
  },
  {
    Icon: Bot,
    title: "AI Agents",
    description:
      "Custom chatbots, RAG pipelines, autonomous agents, and LLM-powered workflows.",
    href: "/services/ai-agent",
  },
  {
    Icon: Workflow,
    title: "Automation",
    description:
      "End-to-end workflow automation, third-party integrations, and data pipelines.",
    href: "/services/automation",
  },
  {
    Icon: Code2,
    title: "Templates",
    description: "Production-ready Next.js starter kits and UI components.",
    href: "/services/template",
  },
];

const contactDetails = [
  {
    Icon: Mail,
    label: "Email",
    value: "awru.contact@gmail.com",
    href: "mailto:awru.contact@gmail.com",
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "+880 1864-055582",
    href: "tel:+8801864055582",
  },
  {
    Icon: MapPin,
    label: "Location",
    value: "Bangladesh",
    href: null,
  },
];

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Container className="px-4 sm:px-6 lg:px-8 pt-12 md:pt-20">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse" />
              <span>About Us</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.12] font-heading">
              We build what your
              <br />
              business needs to grow.
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed pt-1">
              AwruLab is a focused digital product studio based in Bangladesh,
              building modern web applications, AI agents, automation systems,
              and premium software templates for startups and growing businesses
              worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/contact">
                <PrimaryButton showShadow>
                  <span>Start a Project</span>
                  <ArrowRight size={14} />
                </PrimaryButton>
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 pb-2 select-none">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-blue-600 -rotate-12 shrink-0 mb-4"
            >
              <path d="M4 12l4-4 4 4 4-4 4 4" />
            </svg>

            <div className="flex flex-col">
              <span className="text-sm font-medium italic text-neutral-700 dark:text-neutral-300 leading-snug">
                Fast delivery.
                <br />
                Clean code.
                <br />
                Built to scale.
              </span>
              <svg
                width="48"
                height="36"
                viewBox="0 0 60 45"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-neutral-800 dark:text-neutral-300 ml-6 -mt-1"
              >
                <path d="M10 5 C 25 15, 38 25, 32 38 M 32 38 L 24 32 M 32 38 L 35 27" />
              </svg>
            </div>
          </div>
        </header>
      </Container>

      <Container className="px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16 md:space-y-24">
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-5 sm:p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-1"
            >
              <span className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 dark:text-white tracking-tight">
                {stat.value}
              </span>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                About AwruLab
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                A small studio with a sharp focus on digital craft.
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <p>
                AwruLab was built on a simple belief: great software should be
                fast, purposeful, and built to last. We are a lean digital
                product studio working with founders, startups, and established
                businesses to design and ship exceptional web experiences.
              </p>
              <p>
                Our work spans the full product lifecycle — from initial
                architecture and design to full-stack development, AI
                integration, and post-launch maintenance. We do not cut corners,
                we do not add unnecessary bloat, and we keep every project
                focused on what actually moves the needle.
              </p>
              <p>
                Based in Bangladesh, we serve clients globally across the UK,
                USA, UAE, and Southeast Asia, combining world-class engineering
                standards with a commitment to honest partnership.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {[
                "Next.js",
                "TypeScript",
                "AI & LLM",
                "Automation",
                "Tailwind CSS",
                "Python",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/70 dark:border-neutral-700/60"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {contactDetails.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium uppercase tracking-wider">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white hover:text-primary dark:hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-8">
          <div className="space-y-1 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              What We Stand For
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              The principles that guide every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((item, index) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 sm:p-7 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 space-y-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="space-y-8">
          <div className="space-y-1 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              What We Build
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Four specialized service areas, one integrated studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((item, index) => {
              const Icon = item.Icon;
              return (
                <Link
                  key={index}
                  href={item.href}
                  className="group p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-lg dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)] space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Icon size={20} />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors pt-2">
                    <span>Learn more</span>
                    <ArrowRight
                      size={12}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-1 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Technologies We Use
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Our curated stack of modern, battle-tested tools and frameworks.
            </p>
          </div>
          <TechnologyIconMarque isHover />
        </section>

        <section className="p-8 sm:p-12 rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-linear-to-b from-neutral-50 to-neutral-100/60 dark:from-neutral-900/60 dark:to-neutral-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <CheckCircle2 size={15} />
              <span>Let&apos;s Work Together</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Have a project in mind? Let&apos;s talk.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Reach us at{" "}
              <a
                href="mailto:awru.contact@gmail.com"
                className="text-primary hover:underline font-medium"
              >
                awru.contact@gmail.com
              </a>{" "}
              or{" "}
              <a
                href="tel:+8801864055582"
                className="text-primary hover:underline font-medium"
              >
                +880 1864-055582
              </a>
              . We typically respond within 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link href="/contact">
              <PrimaryButton showShadow>
                <span>Start a Conversation</span>
                <ArrowRight size={14} />
              </PrimaryButton>
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
