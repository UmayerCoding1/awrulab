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

export const Contact = () => {
  const items = [
    { label: "Select a Service", value: null },
    { label: "Web Development", value: "web-development" },
    { label: "AI Agent", value: "ai-agent" },
    { label: "Automation", value: "automation" },
    { label: "Template", value: "template" },
  ];
  return (
    <div className="bg-neutral-50 p-4">
      <div className="max-w-7xl mx-auto w-full  ">
        <div className="flex flex-col gap-2">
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
          <div className="w-180 border-r  relative  dark:shadow-none dark:bg-neutral-900 px-4 py-2 flex flex-col gap-6">
            {/* send message header */}
            <div className="w-full dark:border-neutral-800 space-y-1">
              <h2 className="text-lg font-semibold tracking-tight  ">
                Tell us about yourself
              </h2>
              <p className="text-sm font-medium text-neutral-500">
                Share your email and project details so we can understand your
                needs.
              </p>
            </div>
            <div className="w-full  flex flex-col gap-4">
              <div className="flex  flex-col gap-1 ">
                <Label htmlFor="email" className="ml-1.5 font-medium text-sm">
                  Email
                </Label>
                <Input
                  type="email"
                  id="email"
                  placeholder="your@company.com"
                  className="w-full bg-white"
                />
              </div>

              <div className="flex  flex-col gap-1 ">
                <Label htmlFor="email" className="ml-1.5 font-medium text-sm">
                  What do you need?
                </Label>

                <Select items={items}>
                  <SelectTrigger className={"w-full max-w-full bg-white"}>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex  flex-col gap-1 ">
                <Label htmlFor="email" className="ml-1.5 font-medium text-sm">
                  Project details
                </Label>
                <Textarea
                  placeholder="Tell us about your project..."
                  className="w-full min-h-[100px] bg-white"
                  maxLength={500}
                />
              </div>

              <PrimaryButton
                className="w-full  h-10 min-h-10 rounded-lg"
                childBtnStyleClass="rounded-lg"
              >
                Send
              </PrimaryButton>
            </div>
          </div>

          <div className="w-full relative  dark:shadow-none dark:bg-neutral-900 px-4 py-2 flex flex-col gap-6">
            <div className="w-full dark:border-neutral-800 space-y-1">
              <h2 className="text-lg font-semibold tracking-tight  ">
                Schedule a meeting
              </h2>
              <p className="text-sm font-medium text-neutral-500">
                Choose a convenient date and time to discuss your project.
              </p>
            </div>
            {/* send message body */}
            <div className="w-full flex-1 mt-4 ">
              <div>canalder</div>
              <div>Time solt</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
