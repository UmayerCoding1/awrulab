"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Interval, WeeklyScheduleProps } from "./types";
import { playSound } from "@/lib/sound";

interface WeeklyScheduleDayRowProps {
  day: WeeklyScheduleProps;
  onToggleDay: (dayId: string, isEnabled: boolean) => void;
  onOpenAddInterval: (dayId: string) => void;
  onRemoveInterval?: (dayId: string, intervalId: string) => void;
}

export function WeeklyScheduleDayRow({
  day,
  onToggleDay,
  onOpenAddInterval,
  onRemoveInterval,
}: WeeklyScheduleDayRowProps) {
  return (
    <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-950/30">
      <div className="flex items-center gap-3 w-44 shrink-0">
        <input
          type="checkbox"
          id={`day-${day.id}`}
          checked={day.isEnabled}
          onChange={() => {
            playSound(day.isEnabled ? "close" : "open");
            onToggleDay(day.id, day.isEnabled);
          }}
          className="size-4 rounded border-neutral-300 dark:border-neutral-700 text-neutral-900 focus:ring-neutral-900 dark:focus:ring-white"
        />
        <label
          htmlFor={`day-${day.id}`}
          className={cn(
            "text-xs sm:text-sm font-semibold cursor-pointer select-none",
            day.isEnabled
              ? "text-neutral-900 dark:text-neutral-100"
              : "text-neutral-400 dark:text-neutral-600 line-through"
          )}
        >
          {day.day}
        </label>
      </div>

      <div className="flex-1 flex flex-col gap-2.5">
        {!day.isEnabled ? (
          <span className="text-xs text-neutral-400 italic py-1">
            Unavailable
          </span>
        ) : (
          day.intervals.map((interval: Interval) => (
            <div
              key={interval.id}
              className="flex flex-wrap items-center gap-2 text-xs"
            >
              <input
                type="time"
                value={interval.startTime}
                readOnly
                className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
              />
              <span className="text-neutral-400 font-medium">–</span>
              <input
                type="time"
                value={interval.endTime}
                readOnly
                className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
              />

              {day.intervals.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    playSound("close");
                    onRemoveInterval?.(day.id, interval.id);
                  }}
                  className="p-1.5 rounded-md text-neutral-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  title="Delete interval"
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {day.isEnabled && (
        <div className="shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => {
              playSound("open");
              onOpenAddInterval(day.id);
            }}
            className="flex items-center gap-1 text-[11px] text-neutral-600 dark:text-neutral-400 border border-dashed border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 cursor-pointer"
          >
            <Plus className="size-3" />
            <span>Add Interval</span>
          </Button>
        </div>
      )}
    </div>
  );
}
