"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Clock, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { AvailabilitySettings } from "@/moke-data/booking-data";
import { durations, timezones } from "./types";
import { playSound } from "@/lib/sound";

interface GeneralSettingsProps {
  settings: AvailabilitySettings | null;
  onDurationChange?: (duration: number) => void;
  onTimezoneChange?: (timezone: string) => void;
}

export function GeneralSettings({
  settings,
  onDurationChange,
  onTimezoneChange,
}: GeneralSettingsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
          <Clock className="size-3.5 text-neutral-500" />
          Meeting Duration
        </Label>
        <div className="grid grid-cols-4 gap-2">
          {durations.map((duration) => (
            <button
              key={duration}
              type="button"
              onClick={() => onDurationChange?.(duration)}
              className={cn(
                "py-2 rounded-lg border text-xs font-medium transition-all text-center",
                settings?.meetingDuration === duration
                  ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white shadow-xs"
                  : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              )}
            >
              {duration} mins
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
          <Globe className="size-3.5 text-neutral-500" />
          Default Timezone
        </Label>
        <select
          value={settings?.timezone || ""}
          onChange={(e) => {
            playSound("select");
            onTimezoneChange?.(e.target.value);
          }}
          className="w-full h-9 px-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium outline-none focus:border-neutral-400 dark:focus:border-neutral-600"
        >
          {timezones.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
