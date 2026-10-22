"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { GridBackground } from "./GridBackground";
import { motion } from "motion/react";
import { Settings } from "lucide-react";
import { PrimaryButton } from "./primary-button";
import { useRouter } from "next/navigation";

export const ServiceNotFound = () => {
  const route = useRouter();
  return (
    <div
      className={cn(
        "w-full h-[calc(100vh-72px)]",
        "flex",
        "items-center",
        "justify-center",
      )}
    >
      {/* <div className="relative w-full h-[calc(100vh-72px)]"> */}
      <GridBackground />
      <div className="  z-20 flex flex-col items-center gap-10">
        <div className="flex flex-col  gap-2">
          {Array.from({ length: 3 }).map((_, i) => {
            return (
              <motion.div
                initial={{
                  opacity: 0,
                  x: 0,
                  y: 0,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: i === 0 ? 12 : i === 1 ? 0 : -12,
                }}
                transition={{
                  delay: i * 0.2,
                }}
                key={i}
                className={cn(
                  "border  w-100 h-20 bg-neutral-50 z-10 rounded-2xl bg-linear-to-b from-neutral-100 to-neutral-50 p-2 flex items-center gap-4",

                  i === 1 &&
                    "shadow-lg z-20 border-2 h-22 border-white bg-linear-to-b from-neutral-200 vai-neutral-100 to-white",
                )}
              >
                <div className=" border w-16 h-full bg-neutral-100 rounded-lg flex items-center justify-center">
                  <Settings size={16} className="text-neutral-600" />
                </div>

                <div className="flex-1 flex flex-col  gap-1">
                  <div className="h-4  w-full rounded-sm  border  bg-linear-to-b from-neutral-400 vai-neutral-200"></div>
                  <div className="h-4  w-40 rounded-sm  border bg-linear-to-b from-neutral-300 to-neutral-100 "></div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.8,
          }}
          className="flex flex-col items-center space-y-8"
        >
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-3xl font-semibold tracking-tight">
              Service Not Found
            </h3>
            <p className="text-neutral-500 font-medium text-md tracking-tighter">
              Looks like this service took a different route. Let’s get you back
              on track.
            </p>
          </div>

          <PrimaryButton
            onClick={() => {
              route.push("/services");
            }}
          >
            Explore All Services
          </PrimaryButton>
        </motion.div>
      </div>
      {/* </div> */}
    </div>
  );
};
