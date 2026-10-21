"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/card/project-card";
import {
  projectsData,
  projectCategories,
  ProjectCategory,
} from "@/lib/projects-data";
import { cn } from "@/lib/utils";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const featuredProjects = projectsData.filter((project) => project.featured);

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData.filter((project) => !project.featured)
      : projectsData.filter(
          (project) =>
            !project.featured && project.category === selectedCategory,
        );

  const scrollToAllProjects = () => {
    const el = document.getElementById("all-projects-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Container className="px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16 md:space-y-24">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse" />
              <span>Our Projects</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.12] font-heading">
              Ideas into real products.
              <br />
              Built with purpose.
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed pt-1">
              We build modern web applications, AI-powered tools and digital
              products that solve real problems and create lasting impact.
            </p>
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
                Real projects.
                <br />
                Happy clients.
                <br />
                Growing together.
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

        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-900 pb-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Featured projects
            </h2>

            <button
              type="button"
              onClick={scrollToAllProjects}
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>View all work</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-2">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="featured"
              />
            ))}
          </div>
        </section>

        <section id="all-projects-section" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-900 pb-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              All projects
            </h2>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-neutral-100/80 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 w-fit">
              {projectCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer",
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} variant="standard" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </Container>
    </div>
  );
}
