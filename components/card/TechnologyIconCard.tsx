"use client";
import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import Image from "next/image";

type TechnologyIconProps = {
  icon: string;
  name: string;
  className?: string;
};

export const TechnologyIconCard = ({
  icon,
  className,
  name,
}: TechnologyIconProps) => {
  console.log(icon);
  return (
    <motion.div
      className={cn(
        " flex flex-col items-center justify-center mx-2  border-neutral-300 dark:border-neutral-700 px-2 py-2 rounded-lg  w-fit h-10",
        className,
      )}
    >
      <Image
        src={icon}
        alt={name}
        width={100}
        height={100}
        className="w-6 h-6 object-"
      />
      {/* <p className="text-sm font-medium">{name}</p> */}
    </motion.div>
  );
};
