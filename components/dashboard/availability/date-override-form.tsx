"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { TimeInterval } from "@/moke-data/booking-data";
import { Calendar, Plus, Trash2 } from "lucide-react";

interface DateOverrideFormProps {
  overrideDate: string;
  setOverrideDate: (date: string) => void;
  overrideUnavailable: boolean;
  setOverrideUnavailable: (unavailable: boolean) => void;
  overrideReason: string;
  setOverrideReason: (reason: string) => void;
  overrideIntervals: TimeInterval[];
  setOverrideIntervals: React.Dispatch<React.SetStateAction<TimeInterval[]>>;
  onSubmit?: (e: React.FormEvent) => void;
  onAddInterval?: () => void;
  onRemoveInterval?: (id: string) => void;
}

export function DateOverrideForm({
  overrideDate,
  setOverrideDate,
  overrideUnavailable,
  setOverrideUnavailable,
  overrideReason,
  setOverrideReason,
  overrideIntervals,
  setOverrideIntervals,
  onSubmit,
  onAddInterval,
  onRemoveInterval,
}: DateOverrideFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="lg:col-span-5 p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-4"
    >
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <Calendar className="size-4" />
          Add Date Override
        </h3>
        <p className="text-xs text-neutral-500">
          Mark specific dates as fully unavailable or override daily working hours.
        </p>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-medium">Select Date *</Label>
        <Input
          type="date"
          required
          value={overrideDate}
          onChange={(e) => setOverrideDate(e.target.value)}
          className="text-xs h-9 bg-neutral-50/50 dark:bg-neutral-950/50"
        />
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-medium">Override Type</Label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setOverrideUnavailable(true)}
            className={cn(
              "py-2 px-3 rounded-lg border text-xs font-medium transition-all text-center",
              overrideUnavailable
                ? "bg-red-50 text-red-700 border-red-300 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800"
                : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400"
            )}
          >
            Unavailable (Off)
          </button>
        </div>
      </div>

      {!overrideUnavailable && (
        <div className="space-y-2 p-3 rounded-lg border border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/50">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-medium">Working Intervals</Label>
            {onAddInterval && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={onAddInterval}
                className="text-[11px] h-6 flex items-center gap-1"
              >
                <Plus className="size-3" />
                <span>Add</span>
              </Button>
            )}
          </div>

          {overrideIntervals.map((interval) => (
            <div key={interval.id} className="flex items-center gap-2 text-xs">
              <input
                type="time"
                value={interval.startTime}
                onChange={(e) => {
                  const val = e.target.value;
                  setOverrideIntervals((prev) =>
                    prev.map((i) =>
                      i.id === interval.id ? { ...i, startTime: val } : i
                    )
                  );
                }}
                className="h-8 px-2 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-mono"
              />
              <span className="text-neutral-400">–</span>
              <input
                type="time"
                value={interval.endTime}
                onChange={(e) => {
                  const val = e.target.value;
                  setOverrideIntervals((prev) =>
                    prev.map((i) =>
                      i.id === interval.id ? { ...i, endTime: val } : i
                    )
                  );
                }}
                className="h-8 px-2 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-mono"
              />
              {overrideIntervals.length > 1 && onRemoveInterval && (
                <button
                  type="button"
                  onClick={() => onRemoveInterval(interval.id)}
                  className="text-neutral-400 hover:text-red-500 p-1"
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="space-y-1.5">
        <Label className="text-xs font-medium">Reason / Label</Label>
        <Input
          type="text"
          value={overrideReason}
          onChange={(e) => setOverrideReason(e.target.value)}
          placeholder="e.g. National Holiday, Conference, Half day"
          className="text-xs h-9 bg-neutral-50/50 dark:bg-neutral-950/50"
        />
      </div>

      <Button
        type="submit"
        disabled={!overrideDate}
        className="w-full text-xs font-medium h-9 flex items-center justify-center gap-2"
      >
        <Plus className="size-4" />
        <span>Add Date Override</span>
      </Button>
    </form>
  );
}
