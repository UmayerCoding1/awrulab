"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  Cpu,
  Database,
  FileSearch,
  Headphones,
  LucideIcon,
  Mic,
  Network,
  Sparkles,
  UserCheck,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import ClarityHero from "../ClarityHero";

interface ServiceType {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const aiAgentServices: ServiceType[] = [
  {
    title: "AI Chatbots",
    description:
      "Intelligent conversational agents trained on your business data to handle customer inquiries 24/7.",
    Icon: Bot,
  },
  {
    title: "Workflow Automation",
    description:
      "End-to-end task automation connecting AI models to your daily business tools and internal processes.",
    Icon: Workflow,
  },
  {
    title: "Custom AI Agents",
    description:
      "Autonomous agents engineered with memory, reasoning loops, and multi-step execution capabilities.",
    Icon: Brain,
  },
  {
    title: "Customer Support Agents",
    description:
      "AI support assistants resolving tickets, triaging issues, and escalating complex queries smoothly.",
    Icon: Headphones,
  },
  {
    title: "RAG & Knowledge Base Systems",
    description:
      "Retrieval-Augmented Generation that lets AI search your internal documents with accurate citations.",
    Icon: Database,
  },
  {
    title: "Lead Qualification Agents",
    description:
      "Proactive sales bots that engage website visitors, gather requirements, and book meetings directly.",
    Icon: UserCheck,
  },
  {
    title: "Autonomous Task Copilots",
    description:
      "Specialized copilot tools that generate reports, summarize discussions, and execute operational tasks.",
    Icon: Sparkles,
  },
  {
    title: "Document Parsing & Insights",
    description:
      "Automated extraction and structuring of invoices, contracts, receipts, and PDF files via vision & NLP.",
    Icon: FileSearch,
  },
  {
    title: "Multi-Agent Orchestration",
    description:
      "Collaborative systems where specialized agents coordinate together to solve complex business problems.",
    Icon: Network,
  },
  {
    title: "AI Integrations & Fine-Tuning",
    description:
      "Connecting OpenAI, Anthropic, or open-source LLMs into existing software with custom fine-tuning.",
    Icon: Cpu,
  },
  {
    title: "Voice & Conversational AI",
    description:
      "Voice-driven assistants offering realistic speech recognition, synthesis, and interactive phone handling.",
    Icon: Mic,
  },
  {
    title: "Predictive Analytics & Forecasting",
    description:
      "Machine learning workflows predicting market trends, inventory requirements, and user behavior.",
    Icon: BarChart3,
  },
];

const highlights = [
  {
    value: "24/7",
    label: "Autonomous Operation",
    detail:
      "Agents run non-stop, resolving queries and executing workflows without latency",
  },
  {
    value: "Multi-LLM",
    label: "Model Flexibility",
    detail:
      "Seamless integration across OpenAI GPT-4o, Claude 3.5, Gemini, and local LLMs",
  },
  {
    value: "Zero Hallucination",
    label: "Strict Grounding",
    detail:
      "RAG architecture with vector databases and source-backed validation checks",
  },
  {
    value: "SOC2 Ready",
    label: "Enterprise Security",
    detail:
      "Strict data privacy boundaries ensuring your internal data is never leaked",
  },
];

const workflow = [
  {
    step: "01",
    title: "Use-Case & Data Audit",
    description:
      "We identify high-leverage workflows and audit internal data sources suitable for automation.",
  },
  {
    step: "02",
    title: "Knowledge & RAG Pipeline",
    description:
      "Ingesting documents, setting up embeddings, vector indices, and tool-calling interfaces.",
  },
  {
    step: "03",
    title: "Agent Prompting & Testing",
    description:
      "Iterative prompt engineering, guardrails testing, and benchmarking against edge cases.",
  },
  {
    step: "04",
    title: "Deployment & Guardrails",
    description:
      "Live integration into chat widgets, Slack, email, or internal dashboards with monitoring.",
  },
];

export const AiAgentDetails = ({ type }: { type: string }) => {
  return (
    <div className="w-full min-h-screen text-white dark:bg-neutral-950 dark:text-neutral-100 font-body">
      <ClarityHero color="bg-purple-600 dark:bg-purple-700">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-2xl px-2 py-1 rounded-full ">
              <span className="w-2 h-2 rounded-full bg-purple-100 dark:bg-purple-500 animate-pulse" />
              <span>Services / AI Agents</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight dark:text-white leading-[1.12] font-heading">
              Autonomous AI agents.
              <br />
              Tailored to your business.
            </h1>

            <p className="text-base sm:text-lg text-neutral-50 max-w-2xl text-left leading-relaxed pt-1">
              Automate repetitive operations, empower your support team, and
              unlock instant data insights with custom-built artificial
              intelligence agents, copilots, and reasoning systems.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/contact">
                <PrimaryButton showShadow>
                  <span>Build an AI Agent</span>
                  <ArrowRight size={14} />
                </PrimaryButton>
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 h-12 text-sm font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-800 text-neutral-50 dark:text-neutral-50 transition-colors"
              >
                <span>View AI Work</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-start gap-3 p-6 rounded-2xl border border-white/30 dark:border-white/10 bg-white/30 dark:bg-white/5 backdrop-blur-2xl shadow-xl shadow-black/5 max-w-sm">
            <div className="flex items-center gap-2 text-white text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Intelligent Automation</span>
            </div>
            <p className="text-xs text-white leading-relaxed">
              Equipped with long-term memory, custom tools, and RAG pipelines to
              handle complex interactions with accuracy and speed.
            </p>
            <div className="w-full flex items-center justify-between text-[11px] text-white border-t border-white/60 dark:border-white/60 pt-3">
              <span>LangChain & LangGraph</span>
              <span>OpenAI & Claude</span>
              <span>Vector Search</span>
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
                AI Agent Solutions
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Specialized AI systems built to execute real work across your
                organization.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 w-fit">
              {aiAgentServices.length} Capabilities
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiAgentServices.map((item, index) => {
              const Icon = item.Icon;
              return (
                <Link
                href={`/contact?service=${type}&serviceCategory=${item.title}`}  
                  key={index}
                  className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 hover:shadow-lg dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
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
              Agent Development Lifecycle
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              How we take custom agents from concept to high-accuracy production
              systems.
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
              <span>Automate With AI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
              Ready to introduce autonomous AI agents into your business?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Schedule an architecture session with our team to map out how AI
              can save hundreds of hours of manual work every month.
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
