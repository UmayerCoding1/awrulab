"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { DateOverrideType } from "@/moke-data/booking-data";
import { Trash2 } from "lucide-react";

interface DateOverrideListProps {
  overrides: DateOverrideType[];
  onDeleteOverride?: (id: string) => void;
}

export function DateOverrideList({
  overrides,
  onDeleteOverride,
}: DateOverrideListProps) {
  return (
    <div className="lg:col-span-7 space-y-3">
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        Active Overrides ({overrides?.length || 0})
      </h3>

      {!overrides || overrides.length === 0 ? (
        <div className="p-8 rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
          No date overrides configured. All dates follow the weekly schedule.
        </div>
      ) : (
        <div className="space-y-2">
          {overrides.map((override: DateOverrideType) => (
            <div
              key={override.id}
              className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                    {override.date}
                  </span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider",
                      override.isUnavailable
                        ? "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                    )}
                  >
                    {override.isUnavailable ? "Unavailable" : "Custom Hours"}
                  </span>
                </div>

                <p className="text-xs text-neutral-500">
                  {override.reason ||
                    (override.isUnavailable
                      ? "Day off"
                      : "Special working hours")}
                </p>
              </div>

              {onDeleteOverride && (
                <button
                  type="button"
                  onClick={() => onDeleteOverride(override.id)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  title="Remove override"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
