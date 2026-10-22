"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { TemplateItem } from "@/lib/templates-data";
import { cn } from "@/lib/utils";

interface TemplateCardProps {
  template: TemplateItem;
  className?: string;
}

export const TemplateCard = ({ template, className }: TemplateCardProps) => {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between h-full rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 overflow-hidden hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-xl dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]",
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <Link href={`/templates/${template.id}`} className="block w-full h-full">
          <Image
            src={template.image}
            alt={template.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {template.badge && (
          <div className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500 text-white shadow-md">
            {template.badge}
          </div>
        )}

        <div className="absolute bottom-3 left-3 z-10 px-2.5 py-1 rounded-lg text-xs font-semibold bg-black/60 backdrop-blur-md text-white border border-white/10">
          {template.category}
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between flex-1 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {template.subtitle}
            </span>
            <span className="text-base font-bold text-neutral-900 dark:text-white">
              {template.price}
            </span>
          </div>

          <Link href={`/templates/${template.id}`} className="block">
            <h3 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white group-hover:text-primary transition-colors line-clamp-1">
              {template.title}
            </h3>
          </Link>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
            {template.description}
          </p>
        </div>

        <div className="space-y-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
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

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/payment?template=${template.id}`}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 transition-opacity shadow-xs text-center"
            >
              <ShoppingBag size={13} />
              <span>Get Template</span>
            </Link>

            <Link
              href={`/templates/${template.id}`}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-medium border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-center"
            >
              <span>Details</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
