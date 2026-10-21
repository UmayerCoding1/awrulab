"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem } from "@/lib/projects-data";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  variant?: "featured" | "standard";
  className?: string;
}

export const ProjectCard = ({
  project,
  variant = "standard",
  className,
}: ProjectCardProps) => {
  const isFeatured = variant === "featured";

  return (
    <Link
      href={project.link || "#"}
      className={cn(
        "group flex flex-col gap-3.5 transition-all duration-300 cursor-pointer",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-900 shadow-xs group-hover:shadow-md transition-all duration-500",
          isFeatured ? "aspect-[16/10.5]" : "aspect-[16/10]",
        )}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={
            isFeatured
              ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          }
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/[0.02] dark:group-hover:bg-white/[0.02] transition-colors duration-300 pointer-events-none" />
      </div>

      <div className="flex flex-col gap-1.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-neutral-900 dark:text-neutral-100 group-hover:text-primary dark:group-hover:text-primary transition-colors">
            <h3
              className={cn(
                "font-semibold tracking-tight leading-tight",
                isFeatured ? "text-lg md:text-xl" : "text-base",
              )}
            >
              {project.title}
            </h3>
            <ArrowUpRight
              size={isFeatured ? 17 : 15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>

          <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 tabular-nums">
            {project.year}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-normal line-clamp-1">
          {project.subtitle}
        </p>

        <div className="pt-1">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 border border-neutral-200/70 dark:border-neutral-700/60">
            {project.category}
          </span>
        </div>
      </div>
    </Link>
  );
};
