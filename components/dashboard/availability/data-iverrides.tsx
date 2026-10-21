"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import axios from "axios";
import { Calendar, Loader2, Plus, Trash2 } from "lucide-react";
import React, { useState } from "react";

export interface DateOverride {
  id: string;
  date: string;
  isUnavailable: boolean;
  reason?: string;
}

export default function DataOverrides() {
  const [overrides, setOverrides] = useState<DateOverride[]>([]);
  const [overrideDate, setOverrideDate] = useState<string>("");
  const [overrideUnavailable, setOverrideUnavailable] = useState<boolean>(true);
  const [overrideReason, setOverrideReason] = useState<string>("");
  const [isSavingOverride, setIsSavingOverride] = useState<boolean>(false);

  const handleSaveOverride = async (e: React.FormEvent) => {
    try {
      e.preventDefault();

      const dateOverride: DateOverride = {
        id: Date.now().toString(),
        date: overrideDate,
        isUnavailable: overrideUnavailable,
        reason: overrideReason,
      };

      setOverrides((prev) => [...prev, dateOverride]);

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/availability/overrides`,
        dateOverride,
      );

      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSaveOverride}
        className="lg:col-span-5 p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-4"
      >
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
            <Calendar className="size-4" />
            Add Date Override
          </h3>
          <p className="text-xs text-neutral-500">
            Mark specific dates as fully unavailable or override daily working
            hours.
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
                  : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400",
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
          disabled={isSavingOverride || !overrideDate}
          className="w-full text-xs font-medium h-9 flex items-center justify-center gap-2"
        >
          {isSavingOverride ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Plus className="size-4" />
          )}
          <span>Add Date Override</span>
        </Button>
      </form>

      <div className="lg:col-span-7 space-y-3">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Active Overrides ({overrides.length})
        </h3>

        {overrides.length === 0 ? (
          <div className="p-8 rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
            No date overrides configured. All dates follow the weekly schedule.
          </div>
        ) : (
          <div className="space-y-2">
            {overrides.map((override) => (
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
                          : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
                      )}
                    >
                      {override.isUnavailable ? "Unavailable" : "Custom Hours"}
                    </span>
                  </div>
                  <p className="font-medium text-neutral-500 text-sm">
                    {override.reason}
                  </p>
                </div>

                <button
                  type="button"
                  //   onClick={() => handleDeleteOverride(override.id)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  title="Remove override"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
