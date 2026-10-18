"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PrimaryButton } from "./primary-button";

interface FaqItem {
  question: string;
  answer: string;
}

export const Faq = () => {
  const faqs: FaqItem[] = [
    {
      question:
        "What digital services does AwruLab provide from start to finish?",
      answer:
        "We deliver end-to-end digital solutions covering custom web applications (Next.js, TypeScript, React), intelligent AI agents, automated workflow pipelines, system integrations, and premium software templates. From initial strategy and UI/UX design to full deployment and cloud maintenance, we take care of the entire lifecycle.",
    },
    {
      question:
        "How can your custom AI agents and workflow automation help my business?",
      answer:
        "Our custom AI agents and automation scripts eliminate manual data entry, streamline customer support with smart chatbots, sync multi-platform CRMs and inventory tools, and qualify leads automatically 24/7. This helps your team operate faster, minimize human errors, and scale operations without expanding headcount.",
    },
    {
      question: "What is your typical project timeline?",
      answer:
        "Standard websites, custom landing pages, and standalone automation workflows typically launch within 1 to 2 weeks. Comprehensive SaaS platforms, large-scale web apps, or custom AI agent integrations generally take 3 to 6 weeks, structured with transparent milestone updates and weekly progress reviews.",
    },
    {
      question: "How do your flexible payment plans work?",
      answer:
        "We offer transparent monthly, quarterly, and annual payment tiers tailored to your growth phase with no long-term lock-in or hidden fees. You can upgrade, pause, or cancel at any time, with all active agreements including guaranteed response handling and ongoing updates.",
    },
    {
      question: "Do you offer revisions and ongoing post-launch support?",
      answer:
        "Yes, every project comes with unlimited revisions during the build phase to ensure your complete satisfaction. After deployment, we back our work with continuous maintenance, priority troubleshooting, performance monitoring, and lifetime support.",
    },
    {
      question: "How do we get started on a project with AwruLab?",
      answer:
        "You can start by clicking 'Start a Project' or booking a discovery consultation. We will assess your business workflows, outline an architectural plan with accurate deliverables and pricing, and can kick off development within 24 to 48 hours.",
    },
  ];

  return (
    <section
      id="faq"
      className="w-full border-t border-b border-neutral-200/80 dark:border-neutral-800/80 py-20 px-4 relative overflow-hidden bg-neutral-50/50 dark:bg-neutral-950/50"
    >
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center gap-10 relative z-10">
        <div className="border border-primary/40 bg-primary/10 px-4 py-1.5 text-primary font-medium rounded-full text-sm tracking-wide shadow-[0_0_20px_rgba(38,103,255,0.2)]">
          FAQ
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <h2 className="text-4xl sm:text-5xl font-semibold font-body tracking-tight text-neutral-900 dark:text-white">
            Your Questions{" "}
            <span className="font-serif italic font-bold text-5xl sm:text-6xl ">
              Answered!
            </span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
            Everything you need to know about our services, workflow automation,
            AI agents, and how we deliver high-impact digital solutions.
          </p>
        </div>

        <Accordion
          defaultValue={["item-0"]}
          className="w-full flex flex-col gap-3.5"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-b border-neutral-200  backdrop-blur-md px-6 transition-all "
            >
              <AccordionTrigger className="text-base sm:text-lg font-semibold text-neutral-900 dark:text-neutral-100 hover:no-underline py-5 cursor-pointer">
                <span className="flex items-center gap-3 text-left">
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed pb-5 pt-1">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
