"use client";
import React from "react";
import { TextShack } from "./text-shack";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "./ui/select";
import { Textarea } from "./ui/textarea";
import { PrimaryButton } from "./primary-button";
import { ScheduleMeeting } from "./Schedule-meeting";

export const Contact = () => {
  const items = [
    { label: "Select a Service", value: null },
    { label: "Web Development", value: "web-development" },
    { label: "AI Agent", value: "ai-agent" },
    { label: "Automation", value: "automation" },
    { label: "Template", value: "template" },
  ];
  return (
    <div className="bg-neutral-50 dark:bg-neutral-900 p-4 max-h-screen">
      <div className="max-w-5xl mx-auto w-full  ">
        <div className="flex flex-col gap-2 items-center">
          <h2 className="text-3xl font-semibold tracking-tight  ">
            Let's {""}
            <TextShack
              className="text-3xl font-semibold tracking-tight "
              animated={false}
            >
              build something
            </TextShack>{" "}
            great !
          </h2>
          <p className="text-sm font-medium text-neutral-500">
            Have a project in mind? Let's talk.
          </p>
        </div>

        {/* shadow-[0_-4px_12px_rgba(0,0,0,0.08)] */}
        <div className="my-10 w-full flex gap-2 ">
          <div className="w-full relative  dark:shadow-none dark:bg-neutral-900 px-4 py-2 flex flex-col gap-6">
            {/* <div className="w-full dark:border-neutral-800 space-y-1">
              <h2 className="text-lg font-semibold tracking-tight  ">
                Schedule a meeting
              </h2>
              <p className="text-sm font-medium text-neutral-500">
                Choose a convenient date and time to discuss your project.
              </p>
            </div> */}
            <div className="w-full flex-1 mt-4">
              <ScheduleMeeting />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
