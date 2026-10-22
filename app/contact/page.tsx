"use client";

import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScheduleMeeting } from "@/components/Schedule-meeting";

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

const services = [
  { label: "Web Development", value: "web-development" },
  { label: "AI Agent", value: "ai-agent" },
  { label: "Automation", value: "automation" },
  { label: "Template", value: "template" },
];

export default function ContactPage() {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <div className="w-full min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Container className="px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-16 md:pb-24 space-y-12 md:space-y-16">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse" />
              <span>Get In Touch</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.12] font-heading">
              Let&apos;s build something
              <br />
              great together.
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed pt-1">
              Have a project in mind? Fill out the form or book a meeting directly. We respond within 24 hours.
            </p>
          </div>

          <div className="hidden lg:flex items-end gap-6 pb-2 select-none">
            {contactDetails.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400">
                    <Icon size={14} />
                  </div>
                  <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-medium">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-primary dark:hover:text-primary transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                      {item.value}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </header>

        <div className="w-full border-t border-neutral-200/70 dark:border-neutral-800/70" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                Send a Message
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Tell us about your project and we&apos;ll get back to you shortly.
              </p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First name</Label>
                  <Input
                    id="first-name"
                    type="text"
                    placeholder="John"
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last name</Label>
                  <Input
                    id="last-name"
                    type="text"
                    placeholder="Doe"
                    className="h-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="h-10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="service">Service you need</Label>
                <Select
                  onValueChange={(val) => setSelectedService(val ?? "")}
                  value={selectedService}
                >
                  <SelectTrigger id="service" className="w-full h-10">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {services.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Estimated budget</Label>
                <Input
                  id="budget"
                  type="text"
                  placeholder="e.g. $500 - $2,000"
                  className="h-10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Project details</Label>
                <Textarea
                  id="message"
                  placeholder="Describe your project, goals, and any specific requirements..."
                  className="min-h-32 resize-none"
                />
              </div>

              <PrimaryButton showShadow type="submit" className="w-full">
                <span>Send Message</span>
                <Send size={14} />
              </PrimaryButton>
            </form>
          </div>

          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
                Book a Meeting
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Pick a date and time that works for you and we&apos;ll connect directly.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40 overflow-hidden">
              <ScheduleMeeting />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:hidden">
              {contactDetails.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon size={14} />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-medium">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-primary transition-colors block"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Prefer a quick reply?{" "}
            <a
              href="mailto:awru.contact@gmail.com"
              className="text-primary hover:underline font-medium"
            >
              Email us directly
            </a>{" "}
            and we&apos;ll respond within 24 hours.
          </p>
          <div className="flex items-center gap-2 text-xs text-neutral-400 dark:text-neutral-500">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>Currently accepting new projects</span>
          </div>
        </div>
      </Container>
    </div>
  );
}
