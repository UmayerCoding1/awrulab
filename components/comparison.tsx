"use client";
import React from "react";
import { Logo } from "@/components/logo";
import { Check, X, Users, PenTool, UserCheck, Briefcase } from "lucide-react";
import { motion } from "motion/react";

interface ComparisonRow {
  name: string;
  description: string;
  icon?: React.ReactNode;
  isFeatured?: boolean;
  features: {
    speed: boolean;
    flexibility: boolean;
    quality: boolean;
    scalability: boolean;
    affordability: boolean;
  };
}

export const Comparison = () => {
  const comparisonData: ComparisonRow[] = [
    {
      name: "AwruLab",
      description:
        "Expert-driven & committed to higher quality. Get effective result & full support without hiring in-house employees",
      isFeatured: true,
      features: {
        speed: true,
        flexibility: true,
        quality: true,
        scalability: true,
        affordability: true,
      },
    },
    {
      name: "In House Team",
      description:
        "A full-time designer may ensure brand consistency, but there's a risk of limited expertise even though you pay regularly",
      icon: <Users className="w-5 h-5 text-white" />,
      features: {
        speed: false,
        flexibility: false,
        quality: false,
        scalability: true,
        affordability: false,
      },
    },
    {
      name: "Creative Agencies",
      description:
        "Agencies offer structured processes but mostly with high costs, long timelines, and less flexibility for your projects",
      icon: <PenTool className="w-5 h-5 text-white" />,
      features: {
        speed: false,
        flexibility: false,
        quality: true,
        scalability: true,
        affordability: false,
      },
    },
    {
      name: "Freelancers",
      description:
        "Freelancers may provide affordable design services but they mostly lack consistency, reliability, and collaboration",
      icon: <UserCheck className="w-5 h-5 text-white" />,
      features: {
        speed: false,
        flexibility: true,
        quality: false,
        scalability: false,
        affordability: true,
      },
    },
    {
      name: "Self-Service Tools",
      description:
        "DIY tools like website builders are budget-friendly, but you can't expect strategic thinking & originality",
      icon: <Briefcase className="w-5 h-5 text-white" />,
      features: {
        speed: false,
        flexibility: false,
        quality: true,
        scalability: true,
        affordability: false,
      },
    },
  ];

  return (
    <section className="relative w-full  px-4 py-20 flex flex-col items-center bg-[#080808] dark:bg-black overflow-hidden">
      <div className="max-w6xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ x: 0, opacity: 0.5, scale: 0.8 }}
          animate={{
            x: [0, 200, 0],
            opacity: [0.1, 0.5, 0.1],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute top-40 left-10 w-80 h-60 bg-primary blur-2xl "
        ></motion.div>

        <motion.div
          initial={{ x: 0, opacity: 0.5, scale: 0.8 }}
          animate={{
            x: [0, -200, 0],
            y: [0, 100, 0],
            opacity: [0.1, 0.5, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute top-40 right-10 w-80 h-60 bg-primary blur-2xl "
        ></motion.div>
        {/* <motion.div
          initial={{ x: -200 }}
          animate={{ x: 0 }}
          className="absolute top-40 left-10 w-80 h-60 bg-primary blur-2xl"
        ></motion.div> */}

        <div className="border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-blue-400 font-medium rounded-full text-xs tracking-wide shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          Why Choose Us
        </div>

        <div className="mt-5 mb-14 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
            AwruLab&apos;s Alternative?
          </h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight mt-1.5">
            <span className="font-serif italic font-normal text-neutral-300">
              Think
            </span>{" "}
            <span className="font-bold">One More Time!</span>
          </p>
        </div>

        <div className="w-full overflow-x-auto scrollbar-hide pb-4">
          <div className="min-w-[760px] w-full flex flex-col gap-3">
            <div className="flex items-center justify-between w-full px-6 py-2 text-xs md:text-sm font-medium text-neutral-400">
              <div className="w-[44%]">Platform</div>
              <div className="flex-1 text-center">Speed</div>
              <div className="flex-1 text-center">Flexibility</div>
              <div className="flex-1 text-center">Quality</div>
              <div className="flex-1 text-center">Scalability</div>
              <div className="flex-1 text-center">Affordability</div>
            </div>

            <div className="flex flex-col gap-3">
              {comparisonData.map((row) => {
                if (row.isFeatured) {
                  return (
                    <div
                      key={row.name}
                      className="relative rounded-2xl bg-gradient-to-r from-blue-950/70 via-blue-900/50 to-blue-950/70 border border-blue-500/40 shadow-[0_0_35px_rgba(139,92,246,0.18)] p-5 md:p-6 flex items-center justify-between w-full backdrop-blur-md"
                    >
                      <div className="w-[44%] flex items-center gap-4 pr-6">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 flex items-center justify-center shrink-0 shadow-lg p-2.5">
                          <Logo
                            type="icon"
                            href={null}
                            className="w-6 h-6 [&_path]:fill-white shrink-0"
                          />
                        </div>
                        <div>
                          <h4 className="text-base md:text-lg font-bold text-white tracking-tight">
                            {row.name}
                          </h4>
                          <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                            {row.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex-1 flex justify-center">
                        <Check
                          className="w-5 h-5 text-neutral-100"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="flex-1 flex justify-center">
                        <Check
                          className="w-5 h-5 text-neutral-100"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="flex-1 flex justify-center">
                        <Check
                          className="w-5 h-5 text-neutral-100"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="flex-1 flex justify-center">
                        <Check
                          className="w-5 h-5 text-neutral-100"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="flex-1 flex justify-center">
                        <Check
                          className="w-5 h-5 text-neutral-100"
                          strokeWidth={2}
                        />
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={row.name}
                    className="px-6 py-5 flex items-center justify-between w-full border-b border-neutral-800/60 hover:bg-white/[0.02] transition-colors rounded-xl"
                  >
                    <div className="w-[44%] flex items-center gap-4 pr-6">
                      <div className="w-12 h-12 rounded-xl bg-[#092356] border border-neutral-500 flex items-center justify-center shrink-0 shadow-xs">
                        {row.icon}
                      </div>
                      <div>
                        <h4 className="text-sm md:text-base font-semibold text-white tracking-tight">
                          {row.name}
                        </h4>
                        <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                          {row.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex-1 flex justify-center">
                      {row.features.speed ? (
                        <Check
                          className="w-4 h-4 text-neutral-300"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <X
                          className="w-4 h-4 text-rose-500/80"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                    <div className="flex-1 flex justify-center">
                      {row.features.flexibility ? (
                        <Check
                          className="w-4 h-4 text-neutral-300"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <X
                          className="w-4 h-4 text-rose-500/80"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                    <div className="flex-1 flex justify-center">
                      {row.features.quality ? (
                        <Check
                          className="w-4 h-4 text-neutral-300"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <X
                          className="w-4 h-4 text-rose-500/80"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                    <div className="flex-1 flex justify-center">
                      {row.features.scalability ? (
                        <Check
                          className="w-4 h-4 text-neutral-300"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <X
                          className="w-4 h-4 text-rose-500/80"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                    <div className="flex-1 flex justify-center">
                      {row.features.affordability ? (
                        <Check
                          className="w-4 h-4 text-neutral-300"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <X
                          className="w-4 h-4 text-rose-500/80"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
