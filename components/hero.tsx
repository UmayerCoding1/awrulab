"use client";
import Image from "next/image";
import { PrimaryButton } from "./primary-button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { TechnologyIconMarque } from "./TechnologyIconMarque";

export const Hero = () => {
  return (
    <div className="w-full h-[65vh] md:h-[45vh] lg:h-[90vh] ">
      <div className="w-full h-full md:flex flex-col  items-center justify-center space-y-8">
        <div className="space-y-12 md:space-y-6 flex flex-col items-center">
          <CustomarBages />

          <div className="flex flex-col items-center relative">
            <h1 className="tracking-tight bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 bg-clip-text text-transparent dark:from-neutral-800 dark:via-white dark:to-white relative z-20 mx-auto max-w-7xl py-6 text-center text-4xl font-semibold [text-shadow:0px_1px_3px_rgba(27,37,80,0.14)] md:text-4xl lg:text-7xl">
              We build what your <br className="hidden md:block" /> business
              needs <ServiceCard /> to grow faster
            </h1>
          </div>
          <p className="px-3 md:px-0 md:text-center text-lg text-muted-foreground  max-w-[100ch] mx-auto leading-8">
            From powerful websites to intelligent AI agents and automation
            workflows, we create modern digital solutions that simplify complex
            processes, improve productivity, and give businesses the technology
            they need to move faster and grow with confidence.
          </p>

          <div className="flex gap-8">
            <PrimaryButton showShadow>Start a Project</PrimaryButton>
            <PrimaryButton variant="outline" showShadow>
              View Our Portfolio
            </PrimaryButton>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-4 relative">
          <div className="w-20 h-full bg-linear-to-l from-white to-transparent dark:from-[#0A0A0A] dark:to-transparent absolute z-99 right-0 top-0"></div>
          <div className="w-20 h-full bg-linear-to-r from-white to-transparent dark:from-[#0A0A0A] dark:to-transparent absolute z-99 left-0 top-0"></div>
          <TechnologyIconMarque />
        </div>
      </div>
    </div>
  );
};

const CustomarBages = () => {
  const customarImages = [
    "/assets/avatar/avatar1.webp",
    "/assets/avatar/avatar2.webp",
    "/assets/avatar/avatar3.webp",
    "/assets/avatar/female-3.jpg",
  ];
  return (
    <div className="flex items-center  gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold shadow-sm max-w-md mx-auto">
      <div className="flex items-center -space-x-2">
        {customarImages.map((image, index) => (
          <Image
            key={index}
            src={image}
            alt={`Customar ${index + 1}`}
            width={50}
            height={50}
            className="size-6 rounded-full border-2 border-card object-cover"
          />
        ))}
      </div>
      <p className="">Trusted by 50+ customers & companies worldwide</p>
    </div>
  );
};

const ServiceCard = () => {
  const services = ["Website", "AI Agents", "Automation", "Tech Solutions"];

  const [activeIndex, setActiveIndex] = useState(1);
  const [isIntroFinished, setIsIntroFinished] = useState(false);

  useEffect(() => {
    if (!isIntroFinished) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isIntroFinished]);

  const getService = (position: number) => {
    return services[
      (activeIndex + position - 1 + services.length) % services.length
    ];
  };

  return (
    <motion.span
      initial={{ opacity: 0, y: -250, rotate: 12 }}
      animate={{
        opacity: 1,
        y: [-250, 15, -8, 3, 0],
        rotate: [12, -12, 10, -10, 0],
      }}
      transition={{ duration: 0.5, delay: 0.3 }}
      onAnimationComplete={() => setIsIntroFinished(true)}
      className="inline-flex flex-col text-sm tracking-normal mx-2 relative md:top-2 border dark:border-neutral-300 bg-neutral-100 dark:bg-neutral-900"
    >
      <div className="relative overflow-hidden  w-[150px] h-[40px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={services[activeIndex]}
            initial={{
              y: 40,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: -40,
              opacity: 0,
            }}
            transition={{
              duration: 0.4,
              ease: "easeInOut",
            }}
            className="absolute top-2 left-0 w-full px-2 py-1 text-xl md:text-2xl font-bold text-neutral-900 dark:text-neutral-100"
          >
            <p className=" dark:text-green-50">{services[activeIndex]}</p>
          </motion.span>
        </AnimatePresence>
        <span className="block bg-neutral-800 dark:bg-neutral-200 w-1.5 h-1.5 absolute top-0 left-0" />
        <span className="block bg-neutral-800 dark:bg-neutral-200 w-1.5 h-1.5 absolute top-0 right-0" />
        <span className="block bg-neutral-800 dark:bg-neutral-200 w-1.5 h-1.5 absolute bottom-0 left-0" />
        <span className="block bg-neutral-800 dark:bg-neutral-200 w-1.5 h-1.5 absolute bottom-0 right-0" />
      </div>
    </motion.span>
  );
};
