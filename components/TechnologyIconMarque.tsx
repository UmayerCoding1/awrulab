"use client";
import React from "react";
import Marquee from "react-fast-marquee";
import { TechnologyIconCard } from "./card/TechnologyIconCard";
import { technologies } from "@/lib/technologies";
import { useTheme } from "next-themes";

export const TechnologyIconMarque = ({
  isHover = false,
  speed,
}: {
  isHover?: boolean;
  speed?: number;
}) => {
  const { theme } = useTheme();
  return (
    <div className="space-y-3">
      <Marquee pauseOnHover={isHover ? true : false} speed={speed ? speed : 30}>
        {technologies.map((tech, index) => {
          const icon = theme === "dark" ? tech.icon.dark : tech.icon.light;
          return (
            <TechnologyIconCard
              key={index}
              name={tech.name}
              icon={!tech.icon.dark ? tech.icon.light : icon || ""}
            />
          );
        })}
      </Marquee>
      <Marquee
        direction="right"
        pauseOnHover={isHover ? true : false}
        speed={speed ? speed : 30}
      >
        {technologies.reverse().map((tech, index) => {
          const icon = theme === "dark" ? tech.icon.dark : tech.icon.light;
          return (
            <TechnologyIconCard
              key={index}
              name={tech.name}
              icon={!tech.icon.dark ? tech.icon.light : icon || ""}
            />
          );
        })}
      </Marquee>
    </div>
  );
};
