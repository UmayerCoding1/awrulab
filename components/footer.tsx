"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { PrimaryButton } from "./primary-button";
import { Container } from "./container";
import { IconGithub, IconLinkdine, IconX } from "./svg";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Sparkles,
  ShieldCheck,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Footer = () => {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  const notShowFooterInRoute = ["/dashboard", "/login",'/u/dashboard'];

  if (notShowFooterInRoute.some((route) => pathname?.startsWith(route))) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@awrulab.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const servicesLinks = [
    { title: "Web Development", href: "/services/web-development" },
    { title: "AI Agents & LLMs", href: "/services/ai-agent" },
    { title: "Workflow Automation", href: "/services/automation" },
    { title: "SaaS Product Design", href: "/services" },
    { title: "API & Cloud Integrations", href: "/services" },
    { title: "Template Customization", href: "/services" },
  ];

  const solutionsLinks = [
    { title: "Next.js Templates", href: "/templates" },
    { title: "SaaS Starter Kits", href: "/templates" },
    { title: "Lead Generation CRM", href: "/dashboard" },
    { title: "Multi-Workspace Hub", href: "/dashboard" },
    { title: "Data Pipelines & Sync", href: "/services" },
    { title: "Operational Dashboards", href: "/dashboard" },
  ];

  const companyLinks = [
    { title: "About AwruLab", href: "/about" },
    { title: "Projects & Portfolio", href: "/projects" },
    { title: "Services Breakdown", href: "/services" },
    { title: "Pricing & Plans", href: "/pricing" },
    { title: "Client Dashboard", href: "/dashboard" },
    { title: "Schedule Meeting", href: "/contact" },
  ];

  const resourcesLinks = [
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms of Service", href: "/terms-of-service" },
    { title: "Security Overview", href: "/security-overview" },
  ];

  const socialLinks = [
    {
      name: "X (Twitter)",
      icon: <IconX />,
      href: "https://twitter.com",
    },
    {
      name: "LinkedIn",
      icon: <IconLinkdine />,
      href: "https://linkedin.com",
    },
    {
      name: "GitHub",
      icon: <IconGithub />,
      href: "https://github.com",
    },
  ];

  const isHomePage = pathname === "/";
  console.log(isHomePage);
  return (
    <footer className="w-full bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 border-t border-neutral-200 dark:border-neutral-800 transition-colors duration-300 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-primary/5 blur-[140px] pointer-events-none rounded-full" />

      <Container className="px-4 pt-16 pb-12 relative z-10">
        <div
          className={cn(
            "rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 backdrop-blur-sm p-8 md:p-12 mb-16 shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-none",
            !isHomePage && "hidden ",
          )}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
                <Sparkles size={13} />
                <span>Next-Gen Digital Solutions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Ready to accelerate your business with AI & modern web
                engineering?
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed">
                From high-performing web platforms to intelligent autonomous
                agents and automated pipelines, we build software that drives
                real growth.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2"
              >
                <div className="relative flex-1">
                  <Mail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full h-12 pl-10 pr-4 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                </div>
                <PrimaryButton type="submit" className="h-12 min-h-12">
                  <span>{subscribed ? "Subscribed!" : "Subscribe"}</span>
                  {subscribed ? <Check size={14} /> : <Send size={14} />}
                </PrimaryButton>
              </form>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-primary" />
                  No spam, ever
                </span>
                <span>•</span>
                <span>Weekly AI & tech insights</span>
                <span>•</span>
                <span>Unsubscribe anytime</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-neutral-200 dark:border-neutral-800">
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <Logo className="inline-block" />
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-sm">
                AwruLab is a digital agency and workspace platform combining
                high-impact client acquisitions, autonomous AI systems, and
                delivery operations into one seamless ecosystem.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Accepting new client projects</span>
            </div>

            <div className="space-y-2 pt-1 text-xs text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-neutral-400 shrink-0" />
                <span>Worldwide Remote • San Francisco • Dhaka</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer"
                >
                  <Mail
                    size={14}
                    className="text-neutral-400 group-hover:text-primary transition-colors"
                  />
                  <span>hello@awrulab.com</span>
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-500 font-medium">
                      <Check size={12} /> Copied
                    </span>
                  ) : (
                    <Copy
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              {socialLinks.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-9 h-9 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 flex items-center justify-center transition-all duration-200 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white"
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 font-heading">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 font-heading">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {solutionsLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 font-heading">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 font-heading">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {resourcesLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative py-2 flex items-center justify-center overflow-hidden pointer-events-none select-none">
          <span className="font-heading font-extrabold text-[15vw] sm:text-[14vw] md:text-[12vw] leading-none tracking-tighter text-neutral-950/[0.04] dark:text-white/[0.03] uppercase">
            AWRULAB
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-neutral-500 dark:text-neutral-400">
          <div className="flex flex-wrap items-center gap-4 text-center sm:text-left">
            <span>
              © {new Date().getFullYear()} AwruLab Inc. All rights reserved.
            </span>
            <span className="hidden sm:inline">•</span>
            <span>Crafted for high-performing modern teams.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/system-status"
              className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>All Systems Operational</span>
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
};
