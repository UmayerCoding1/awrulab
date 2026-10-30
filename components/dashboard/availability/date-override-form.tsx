"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { TimeInterval } from "@/moke-data/booking-data";
import { Calendar, Loader, Plus, Trash2 } from "lucide-react";

interface DateOverrideFormProps {
  overrideDate: string;
  setOverrideDate: (date: string) => void;
  overrideUnavailable: boolean;
  setOverrideUnavailable: (unavailable: boolean) => void;
  overrideReason: string;
  setOverrideReason: (reason: string) => void;
  onSubmit?: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export function DateOverrideForm({
  overrideDate,
  setOverrideDate,
  overrideUnavailable,
  setOverrideUnavailable,
  overrideReason,
  setOverrideReason,
  onSubmit,
  isLoading,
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
        {isLoading ? (
          <>
            <Loader className="size-4 animate-spin" />
            <span>Adding Override...</span>
          </>
        ) : (
          <>
            <Plus className="size-4" />
            <span>Add Date Override</span>
          </>
        )}
      </Button>
    </form>
  );
}
