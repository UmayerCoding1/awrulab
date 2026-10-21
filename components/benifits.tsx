"use client";
import Image from "next/image";
import React, { useState } from "react";
import { LifetimeSupport } from "./lifetime-support";

export const Benifits = () => {
  const [activeTab, setActiveTab] = useState("Monthly");

  const skillSet = [
    {
      name: "Sourav Stoll",
      role: "Product Designer",
      avatar: "/assets/testimonials/user-1.webp",
      skills: ["UI Specialist", "Design System"],
    },
    {
      name: "Simanta Ahmed",
      role: "Creative Director",
      avatar: "/assets/testimonials/user-3.webp",
      skills: ["Brand Design", "Design Direction"],
    },
    {
      name: "Aliza Ahamed",
      role: "Sr Product Designer",
      avatar: "/assets/testimonials/user-4.webp",
      skills: ["UX Researcher", "Brand Design"],
    },
    {
      name: "Sojib Ahmed",
      role: "SEO Manager",
      avatar: "/assets/testimonials/user-6.webp",
      skills: ["Growth Marketing", "SEO Strategy"],
    },
  ];

  const radarAvatars = [
    {
      avatar: "/assets/testimonials/user-7.webp",
      className: "top-36 right-12 md:right-14 w-9 h-9",
    },
    {
      avatar: "/assets/testimonials/user-11.webp",
      className: "bottom-14 right-28 md:right-32 w-11 h-11",
    },
    {
      avatar: "/assets/testimonials/user-10.webp",
      className: "bottom-4 right-6 md:right-8 w-11 h-11",
    },
    {
      avatar: "/assets/testimonials/user-13.webp",
      className: "bottom-3 left-48 md:left-56 w-11 h-11",
    },
    {
      avatar: "/assets/testimonials/user-15.webp",
      className: "bottom-16 right-56 md:right-64 w-8 h-8",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto w-full  p-4 flex justify-center items-center flex-col gap-6">
      <div className="border border-primary/40 bg-primary/10 px-4 py-1.5 text-primary font-medium rounded-full text-sm tracking-wide shadow-[0_0_20px_rgba(38,103,255,0.2)]">
        Why Choose Us
      </div>

      <div className="mb-4">
        <h1 className="text-4xl sm:text-5xl text-center font-semibold font-body leading-tight">
          Unmatched{" "}
          <span className="font-italianno font-bold text-5xl sm:text-6xl">
            Benefits
          </span>{" "}
          For <br />
          <span className="font-italianno font-bold text-5xl sm:text-6xl">
            Your
          </span>
          ‍ Success
        </h1>
      </div>

      <div className="w-full flex flex-col gap-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#EEF2FC] via-[#E9EFFB] to-[#DFE8FA] border border-blue-200/50 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950 dark:border-neutral-800 p-7 sm:p-9 overflow-hidden flex flex-col justify-between h-120">
            <div className="absolute inset-0 bg-[radial-gradient(circle,#2563eb,transparent_1px)] opacity-15 dark:opacity-20 dark:bg-[radial-gradient(circle,#3b82f6,transparent_1px)] [background-size:30px_30px]" />
            <div className="space-y-6 z-10">
              <div>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                  Flexible Payment Plans
                </h3>
                <p className="text-sm font-normal text-neutral-500 dark:text-neutral-400 mt-1">
                  Pay your way
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                {["Monthly", "Quarterly", "Annually"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveTab(item)}
                    className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                      activeTab === item
                        ? "bg-white text-neutral-900 shadow-sm border border-neutral-200/80 dark:bg-neutral-800 dark:text-white dark:border-neutral-700"
                        : "bg-white/70 text-neutral-600 hover:bg-white hover:text-neutral-900 border border-white/60 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white dark:border-neutral-800"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-1">
                {["No commitment", "Cancel anytime"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <svg
                      className="w-3 h-3 text-indigo-600 dark:text-blue-400 fill-indigo-600 dark:fill-blue-400 shrink-0"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                    </svg>
                    <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-24 -right-24 pointer-events-none select-none">
              <Image
                src="/assets/payment-cards.png"
                alt="Payment cards"
                width={500}
                height={500}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>

          <div className="relative rounded-[28px] bg-gradient-to-b from-[#E7F0FD] to-[#DCE8FC] border border-blue-200/50 dark:from-neutral-900 dark:to-neutral-950 dark:border-neutral-800 p-7 sm:p-9 overflow-hidden flex flex-col justify-between h-120">
            <div className="z-10">
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                Unlimited Revisions
              </h3>
              <p className="text-sm font-normal text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed max-w-md">
                Enjoy unlimited revisions and lifetime support, ensuring your
                satisfaction at every stage.
              </p>
            </div>

            <div className="relative -mx-7 sm:-mx-9 -mb-7 sm:-mb-9 mt-4 pointer-events-none select-none">
              <Image
                src="/assets/box-2.avif"
                alt="Unlimited Revisions Feedback"
                width={640}
                height={437}
                className="w-full h-auto object-cover object-bottom"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-5 w-full">
          <LifetimeSupport className="lg:w-[35%] shrink-0" />

          <div className="relative rounded-[28px] bg-gradient-to-br from-[#EEF4FD] via-[#E4EDFC] to-[#D9E6FA] border border-blue-200/50 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950 dark:border-neutral-800 p-6 sm:p-8 overflow-hidden h-120 w-full lg:w-[65%] flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="absolute -bottom-24 right-10 md:right-28 w-[640px] h-[640px] pointer-events-none select-none">
              <div className="absolute inset-0 rounded-full border border-blue-200/50 dark:border-neutral-800/70" />
              <div className="absolute inset-16 rounded-full border border-blue-200/40 dark:border-neutral-800/50" />
              <div className="absolute inset-32 rounded-full border border-blue-200/40 dark:border-neutral-800/40" />
              <div className="absolute inset-48 rounded-full border border-blue-200/40 dark:border-neutral-800/30" />
            </div>

            {radarAvatars.map((item, index) => (
              <div
                key={index}
                className={`absolute ${item.className} rounded-full p-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-600 shadow-[0_0_14px_rgba(99,102,241,0.5)] z-0 pointer-events-none`}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src={item.avatar}
                    alt="Team member"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}

            <div className="relative bg-white dark:bg-neutral-900/90 rounded-2xl shadow-[0_12px_32px_rgba(15,23,42,0.06)] dark:shadow-none border border-slate-100 dark:border-neutral-800 p-4 sm:p-5 w-full max-w-[310px] z-10 shrink-0">
              <h4 className="text-sm font-bold text-neutral-800 dark:text-white mb-3">
                Diverse Skill Set
              </h4>
              <div className="flex flex-col gap-3">
                {skillSet.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-neutral-100 dark:border-neutral-800">
                        <Image
                          src={member.avatar}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 leading-tight">
                          {member.name}
                        </p>
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-400 leading-tight mt-0.5">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded text-[9px] font-medium text-sky-600 bg-sky-50 border border-sky-100/90 dark:text-sky-400 dark:bg-sky-950/50 dark:border-sky-800/50 leading-none whitespace-nowrap"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 max-w-[230px] pt-2 self-start">
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight leading-snug">
                Hand-Picked Resources
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2.5 font-normal leading-relaxed">
                Explore a wide array of thoughtfully curated resources that
                showcase the rich diversity and unique perspective from various
                regions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
