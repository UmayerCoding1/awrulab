import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Download,
  Layers,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { Container } from "@/components/container";
import { TemplateCard } from "@/components/card/template-card";
import {
  getRelatedTemplates,
  getTemplateById,
  templatesData,
} from "@/lib/templates-data";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateStaticParams() {
  return templatesData.map((template) => ({
    id: template.id,
  }));
}

export default async function TemplateDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const template = getTemplateById(id);

  if (!template) {
    notFound();
  }

  const related = getRelatedTemplates(template.id, template.category);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Container className="px-4 sm:px-6 lg:px-8 pt-8 md:pt-14 pb-20 space-y-12 md:space-y-16">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Templates</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/70 dark:border-neutral-700/60">
              {template.category}
            </span>
            {template.badge && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500 text-white">
                {template.badge}
              </span>
            )}
          </div>
        </div>

        <header className="space-y-4 max-w-4xl">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
            {template.rating && (
              <span className="inline-flex items-center gap-1 font-semibold text-neutral-900 dark:text-white">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                {template.rating}
              </span>
            )}
            {template.downloads && (
              <span>- {template.downloads}+ downloads</span>
            )}
            {template.pagesCount && (
              <span>- {template.pagesCount} included pages</span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading leading-tight">
            {template.title}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {template.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {template.tech.map((t, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/60"
              >
                {t}
              </span>
            ))}
          </div>
        </header>

        <section className="relative w-full rounded-2xl md:rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-900 overflow-hidden shadow-xl aspect-[16/9] max-h-[600px]">
          <Image
            src={template.image}
            alt={template.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                Template Overview
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {template.subtitle}. This boilerplate has been strictly designed
                and engineered to provide you with everything necessary to launch
                a commercial-ready product in record time. Clean architecture,
                predictable folder hierarchy, and optimized build settings out of
                the box.
              </p>
            </section>

            {template.features && template.features.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                  Key Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {template.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/50 dark:bg-neutral-900/40"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-emerald-500 shrink-0 mt-0.5"
                      />
                      <span className="text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                What&apos;s Included in the Download
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-sm text-neutral-900 dark:text-white">
                    <Code2 size={16} className="text-primary" />
                    <span>Complete Source Code</span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Full Next.js repository with TypeScript, Tailwind v4, and structured components.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-sm text-neutral-900 dark:text-white">
                    <Sparkles size={16} className="text-primary" />
                    <span>Lifetime Free Updates</span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Access all future framework patches, performance upgrades, and new components.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-sm text-neutral-900 dark:text-white">
                    <Layers size={16} className="text-primary" />
                    <span>Commercial License</span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Use for unlimited personal or commercial client projects without restrictions.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-sm text-neutral-900 dark:text-white">
                    <Zap size={16} className="text-primary" />
                    <span>Setup & Deployment Guide</span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Step-by-step instructions for local setup, environment variables, and Vercel launch.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="p-6 sm:p-7 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/80 shadow-lg space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  One-time purchase
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold font-heading text-neutral-900 dark:text-white">
                    {template.price}
                  </span>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400">
                    USD
                  </span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Lifetime access & updates. No recurring subscription.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  href={`/payment?template=${template.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-95 transition-all shadow-md"
                >
                  <ShoppingBag size={16} />
                  <span>Get Template Now</span>
                </Link>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-medium border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  <span>Request Customization</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={15} className="text-emerald-500" />
                  <span>100% Secure SSL Checkout</span>
                </div>
                <div className="flex items-center gap-2">
                  <Download size={15} className="text-emerald-500" />
                  <span>Instant GitHub / ZIP Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock size={15} className="text-emerald-500" />
                  <span>Commercial Project License</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-3 text-xs">
              <span className="font-semibold text-neutral-900 dark:text-white">
                Technical Specifications
              </span>
              <div className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <div className="flex justify-between">
                  <span>Framework</span>
                  <span className="font-medium text-neutral-900 dark:text-white">Next.js 15+</span>
                </div>
                <div className="flex justify-between">
                  <span>Language</span>
                  <span className="font-medium text-neutral-900 dark:text-white">TypeScript Strict</span>
                </div>
                <div className="flex justify-between">
                  <span>Styling</span>
                  <span className="font-medium text-neutral-900 dark:text-white">Tailwind CSS v4</span>
                </div>
                <div className="flex justify-between">
                  <span>Pages</span>
                  <span className="font-medium text-neutral-900 dark:text-white">{template.pagesCount || 10}</span>
                </div>
                <div className="flex justify-between">
                  <span>License</span>
                  <span className="font-medium text-neutral-900 dark:text-white">Commercial</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="space-y-6 pt-12 border-t border-neutral-200/70 dark:border-neutral-800/70">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                Related Templates
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                Other starters you might like in our collection.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => (
                <TemplateCard key={rel.id} template={rel} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}