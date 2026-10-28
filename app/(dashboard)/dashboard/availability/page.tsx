"use client";

import React, { useState } from "react";
import {
  Clock,
  Plus,
  Trash2,
  Save,
  Globe,
  Calendar,
  CheckCircle2,
  Sliders,
  CalendarOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DayOfWeek,
} from "@/moke-data/booking-data";
import { cn } from "@/lib/utils";
import AvailabilitySetting from "@/components/dashboard/availability/availability-setting";
import { DateOverrides } from "@/components/dashboard/availability/date-overrides";

const daysList: { key: DayOfWeek; label: string }[] = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
];





export default function AvailabilityPage() {
  const [activeTab, setActiveTab] = useState<"weekly" | "overrides">("weekly");
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);



  // const handleToggleDay = (day: DayOfWeek) => {
  //   setSettings((prev) => {
  //     const current = prev.schedules[day];
  //     return {
  //       ...prev,
  //       schedules: {
  //         ...prev.schedules,
  //         [day]: {
  //           ...current,
  //           isEnabled: !current.isEnabled,
  //         },
  //       },
  //     };
  //   });
  // };

  // const handleAddInterval = (day: DayOfWeek) => {
  //   setSettings((prev) => {
  //     const current = prev.schedules[day];
  //     return {
  //       ...prev,
  //       schedules: {
  //         ...prev.schedules,
  //         [day]: {
  //           ...current,
  //           intervals: [
  //             ...current.intervals,
  //             {
  //               id: `interval-${Date.now()}`,
  //               startTime: "09:00",
  //               endTime: "17:00",
  //             },
  //           ],
  //         },
  //       },
  //     };
  //   });
  // };

  // const handleRemoveInterval = (day: DayOfWeek, intervalId: string) => {
  //   setSettings((prev) => {
  //     const current = prev.schedules[day];
  //     return {
  //       ...prev,
  //       schedules: {
  //         ...prev.schedules,
  //         [day]: {
  //           ...current,
  //           intervals: current.intervals.filter((i) => i.id !== intervalId),
  //         },
  //       },
  //     };
  //   });
  // };

  // const handleIntervalTimeChange = (
  //   day: DayOfWeek,
  //   intervalId: string,
  //   field: "startTime" | "endTime",
  //   value: string,
  // ) => {
  //   setSettings((prev) => {
  //     const current = prev.schedules[day];
  //     return {
  //       ...prev,
  //       schedules: {
  //         ...prev.schedules,
  //         [day]: {
  //           ...current,
  //           intervals: current.intervals.map((i) =>
  //             i.id === intervalId ? { ...i, [field]: value } : i,
  //           ),
  //         },
  //       },
  //     };
  //   });
  // };

  // const handleSaveSettings = () => {
  //   setSaveSuccess(true);
  //   setTimeout(() => setSaveSuccess(false), 2500);
  // };

  // const handleAddOverrideInterval = () => {
  //   setOverrideIntervals((prev) => [
  //     ...prev,
  //     { id: `ovr-slot-${Date.now()}`, startTime: "09:00", endTime: "12:00" },
  //   ]);
  // };

  // const handleRemoveOverrideInterval = (id: string) => {
  //   setOverrideIntervals((prev) => prev.filter((i) => i.id !== id));
  // };

  // const handleSaveOverride = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (!overrideDate) return;

  //   const newOverride: DateOverride = {
  //     id: `ovr-${Date.now()}`,
  //     date: overrideDate,
  //     isUnavailable: overrideUnavailable,
  //     reason: overrideReason.trim() || undefined,
  //     intervals: overrideUnavailable ? [] : overrideIntervals,
  //   };

  //   setOverrides((prev) => [newOverride, ...prev]);
  //   setOverrideDate("");
  //   setOverrideReason("");
  //   setOverrideUnavailable(true);
  //   setOverrideIntervals([
  //     { id: "ovr-init", startTime: "09:00", endTime: "17:00" },
  //   ]);
  // };

  // const handleDeleteOverride = (id: string) => {
  //   setOverrides((prev) => prev.filter((o) => o.id !== id));
  // };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Availability & Working Hours
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Configure your weekly meeting availability, intervals, meeting
            duration, and date overrides.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {saveSuccess && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 animate-in fade-in">
              <CheckCircle2 className="size-4" />
              Settings saved!
            </span>
          )}

          <Button
            type="button"
            // onClick={handleSaveSettings}
            className="flex items-center gap-2 text-xs font-medium h-9"
          >
            <Save className="size-4" />
            <span>Save Availability</span>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800">
        <button
          type="button"
          onClick={() => setActiveTab("weekly")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-colors -mb-px",
            activeTab === "weekly"
              ? "border-neutral-900 dark:border-white text-neutral-900 dark:text-white"
              : "border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300",
          )}
        >
          <Sliders className="size-4" />
          <span>Weekly Schedule</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("overrides")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-colors -mb-px",
            activeTab === "overrides"
              ? "border-neutral-900 dark:border-white text-neutral-900 dark:text-white"
              : "border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300",
          )}
        >
          <CalendarOff className="size-4" />
          <span>Date Overrides </span>
        </button>
      </div>

      {activeTab === 'weekly' && (
        <AvailabilitySetting />
      )}

      {activeTab === "overrides" && (
        <DateOverrides />
      )}
    </div>
  );
}
