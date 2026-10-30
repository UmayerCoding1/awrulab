import React from "react";
import { CalendarCheck2, Clock, Globe } from "lucide-react";

interface CalendarHeaderProps {
  meetingDuration: number;
  timezone: string;
}

export function CalendarHeader({
  meetingDuration,
  timezone,
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between border-b border-neutral-100 dark:border-neutral-800 px-6 py-4 bg-neutral-50/70 dark:bg-neutral-900/50">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
          <CalendarCheck2 className="size-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Book a Call
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {meetingDuration} Min Meeting
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400">
        <span className="flex items-center gap-1.5 font-medium">
          <Clock className="size-3.5 text-neutral-500" />
          {meetingDuration}m
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <Globe className="size-3.5 text-neutral-500" />
          {timezone}
        </span>
      </div>
    </div>
  );
}
