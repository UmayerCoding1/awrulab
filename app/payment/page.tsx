"use client";

import React, { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Download,
  HelpCircle,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getTemplateById, templatesData } from "@/lib/templates-data";

function PaymentContent() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template") || "nexus-saas";
  const template = getTemplateById(templateId) || templatesData[0];

  const [paymentMethod, setPaymentMethod] = useState<"card" | "stripe" | "paypal">("card");
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
          <CheckCircle2 size={36} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
            Payment Successful!
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Thank you for purchasing{" "}
            <span className="font-semibold text-neutral-900 dark:text-white">
              {template.title}
            </span>
            . Your license and instant download link have been sent to your email.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-4 text-left text-xs">
          <div className="flex justify-between border-b border-neutral-200/70 dark:border-neutral-800/70 pb-3">
            <span className="text-neutral-500">Order ID:</span>
            <span className="font-mono font-medium text-neutral-900 dark:text-white">
              AW-{Math.random().toString(36).substring(2, 9).toUpperCase()}
            </span>
          </div>
          <div className="flex justify-between border-b border-neutral-200/70 dark:border-neutral-800/70 pb-3">
            <span className="text-neutral-500">Amount Paid:</span>
            <span className="font-semibold text-neutral-900 dark:text-white">
              {template.price} USD
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Delivery:</span>
            <span className="text-emerald-500 font-medium">Instant Download</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            href="/templates"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-700 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            Browse More Templates
          </Link>
          <PrimaryButton showShadow className="w-full sm:w-auto" onClick={() => alert("Downloading template source files...")}>
            <Download size={15} />
            <span>Download Files Now</span>
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between gap-4">
        <Link
          href={`/templates/${template.id}`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Template</span>
        </Link>

        <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          <Lock size={13} className="text-emerald-500" />
          <span>End-to-End Encrypted Checkout</span>
        </div>
      </div>

      <header className="space-y-1.5">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
          Complete Your Order
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          One-time payment. Instant access to the repository and updates.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-8"
        >
          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              1. Customer Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first-name">First name</Label>
                <Input
                  id="first-name"
                  type="text"
                  placeholder="Jane"
                  required
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Last name</Label>
                <Input
                  id="last-name"
                  type="text"
                  placeholder="Doe"
                  required
                  className="h-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email address (for license & download delivery)</Label>
              <Input
                id="email"
                type="email"
                placeholder="jane@example.com"
                required
                className="h-10"
              />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              2. Payment Method
            </h2>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-3.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                  paymentMethod === "card"
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900 shadow-xs"
                    : "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                }`}
              >
                <CreditCard size={18} />
                <span className="text-xs font-medium">Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("stripe")}
                className={`p-3.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                  paymentMethod === "stripe"
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900 shadow-xs"
                    : "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                }`}
              >
                <Sparkles size={18} />
                <span className="text-xs font-medium">Stripe</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("paypal")}
                className={`p-3.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                  paymentMethod === "paypal"
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900 shadow-xs"
                    : "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                }`}
              >
                <ShieldCheck size={18} />
                <span className="text-xs font-medium">PayPal</span>
              </button>
            </div>

            {paymentMethod === "card" && (
              <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="card-number">Card number</Label>
                  <Input
                    id="card-number"
                    type="text"
                    placeholder="4242 •••• •••• 4242"
                    required
                    className="h-10 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="card-expiry">Expiration</Label>
                    <Input
                      id="card-expiry"
                      type="text"
                      placeholder="MM / YY"
                      required
                      className="h-10 font-mono"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="card-cvc">CVC</Label>
                    <Input
                      id="card-cvc"
                      type="text"
                      placeholder="CVC"
                      required
                      className="h-10 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          <div className="space-y-3">
            <PrimaryButton showShadow type="submit" className="w-full">
              <Lock size={15} />
              <span>Pay {template.price} & Download</span>
            </PrimaryButton>

            <p className="text-[11px] text-center text-neutral-500 dark:text-neutral-400">
              By completing your order, you agree to our Terms of Service and
              Commercial License.
            </p>
          </div>
        </form>

        <aside className="lg:col-span-5 sticky top-24 space-y-6">
          <div className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-neutral-900/50 shadow-md space-y-6">
            <h3 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-white">
              Order Summary
            </h3>

            <div className="flex items-center gap-4 border-b border-neutral-200/70 dark:border-neutral-800/70 pb-4">
              <div className="relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800">
                <Image
                  src={template.image}
                  alt={template.title}
                  fill
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-0.5 flex-1 min-w-0">
                <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase">
                  {template.category}
                </span>
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
                  {template.title}
                </h4>
                <p className="text-xs text-neutral-500 truncate">
                  {template.subtitle}
                </p>
              </div>

              <span className="text-base font-bold text-neutral-900 dark:text-white shrink-0">
                {template.price}
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-neutral-600 dark:text-neutral-400">
              <div className="flex justify-between">
                <span>Standard License</span>
                <span className="text-neutral-900 dark:text-white font-medium">
                  {template.price}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Lifetime Updates</span>
                <span className="text-emerald-500 font-medium">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Commercial Usage</span>
                <span className="text-emerald-500 font-medium">Included</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-neutral-200/70 dark:border-neutral-800/70 font-semibold text-sm text-neutral-900 dark:text-white">
                <span>Total Amount</span>
                <span>{template.price} USD</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-neutral-200/70 dark:border-neutral-800/70 text-xs text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span>Instant GitHub repository access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span>Clean TypeScript & Tailwind code</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span>30-day money-back guarantee</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Container className="px-4 sm:px-6 lg:px-8 pt-10 md:pt-16 pb-24">
        <Suspense
          fallback={
            <div className="py-24 text-center text-sm text-neutral-500">
              Loading checkout...
            </div>
          }
        >
          <PaymentContent />
        </Suspense>
      </Container>
    </div>
  );
}
