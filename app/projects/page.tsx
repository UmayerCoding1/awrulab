"use client";

import { ArrowDownIcon } from "lucide-react";
import React from "react";
import { motion } from "motion/react";
import ProjectGallery from "@/components/ProjectGallery";

export default function Projects() {
  return (
    <div className="min-h-screen overflow-hidden">
      <div className="flex flex-col items-center justify-between max-h-screen h-[calc(100vh-80px)] py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-5xl font-semibold font-body tracking-tight">
            We build what <br /> moves your business forward.
          </h1>
        </motion.div>

        <ProjectGallery />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="max-w-2xl flex flex-col items-center gap-7"
        >
          <p className="text-lg text-center font-medium text-neutral-600 dark:text-neutral-400">
            AwruLab partners with ambitious businesses to turn ideas into
            powerful digital experiences. From modern websites and custom web
            applications to AI-powered solutions and intelligent automation, we
            design and build products that solve real challenges, streamline
            workflows, and help businesses grow with confidence.
          </p>

          <div className="flex items-center gap-1 border-2 rounded-full border-neutral-100 dark:border-neutral-800 w-fit py-2 px-6 animate-bounce">
            <p className="text-sm font-mono font-medium text-neutral-500 dark:text-neutral-400">
              Scroll down...
            </p>
            <ArrowDownIcon strokeWidth={1} size={13} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
