"use client";

import React, { useState, useEffect } from "react";
import {
  Clock,
  Plus,
  Trash2,
  Save,
  Globe,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sliders,
  CalendarOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DayOfWeek,
  DaySchedule,
  AvailabilitySettings,
  DateOverride,
  TimeInterval,
} from "@/moke-data/booking-data";
import { cn } from "@/lib/utils";
import DataOverrides from "@/components/dashboard/availability/data-iverrides";

const daysList: { key: DayOfWeek; label: string }[] = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
];

const timezones = [
  "Asia/Dhaka",
  "UTC",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Asia/Dubai",
  "Asia/Singapore",
  "Asia/Tokyo",
];

const durations = [15, 30, 45, 60];

export default function AvailabilityPage() {
  const [activeTab, setActiveTab] = useState<"weekly" | "overrides">("weekly");
  const [settings, setSettings] = useState<AvailabilitySettings | null>(null);
  const [overrides, setOverrides] = useState<DateOverride[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [overrideDate, setOverrideDate] = useState<string>("");
  const [overrideUnavailable, setOverrideUnavailable] = useState<boolean>(true);
  const [overrideReason, setOverrideReason] = useState<string>("");
  const [overrideIntervals, setOverrideIntervals] = useState<TimeInterval[]>([
    { id: "ovr-init", startTime: "09:00", endTime: "17:00" },
  ]);
  const [isSavingOverride, setIsSavingOverride] = useState<boolean>(false);

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const res = await fetch("/api/availability");
        if (!res.ok) throw new Error("Failed to load availability settings");
        const data = await res.json();
        setSettings(data.settings);
        setOverrides(data.overrides || []);
      } catch (err: any) {
        setErrorMessage(err.message || "Failed to load data");
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleToggleDay = (day: DayOfWeek) => {
    if (!settings) return;
    const current = settings.schedules[day];
    const isNowEnabled = !current.isEnabled;
    const defaultIntervals =
      current.intervals.length > 0
        ? current.intervals
        : [
            {
              id: `${day}-${Date.now()}`,
              startTime: "09:00",
              endTime: "17:00",
            },
          ];

    setSettings({
      ...settings,
      schedules: {
        ...settings.schedules,
        [day]: {
          ...current,
          isEnabled: isNowEnabled,
          intervals: isNowEnabled ? defaultIntervals : current.intervals,
        },
      },
    });
  };

  const handleAddInterval = (day: DayOfWeek) => {
    if (!settings) return;
    const current = settings.schedules[day];
    const newInterval: TimeInterval = {
      id: `${day}-${Date.now()}`,
      startTime: "13:00",
      endTime: "17:00",
    };

    setSettings({
      ...settings,
      schedules: {
        ...settings.schedules,
        [day]: {
          ...current,
          intervals: [...current.intervals, newInterval],
        },
      },
    });
  };

  const handleRemoveInterval = (day: DayOfWeek, intervalId: string) => {
    if (!settings) return;
    const current = settings.schedules[day];
    const filtered = current.intervals.filter((i) => i.id !== intervalId);

    setSettings({
      ...settings,
      schedules: {
        ...settings.schedules,
        [day]: {
          ...current,
          intervals: filtered,
        },
      },
    });
  };

  const handleIntervalTimeChange = (
    day: DayOfWeek,
    intervalId: string,
    field: "startTime" | "endTime",
    value: string,
  ) => {
    if (!settings) return;
    const current = settings.schedules[day];
    const updated = current.intervals.map((i) =>
      i.id === intervalId ? { ...i, [field]: value } : i,
    );

    setSettings({
      ...settings,
      schedules: {
        ...settings.schedules,
        [day]: {
          ...current,
          intervals: updated,
        },
      },
    });
  };

  const handleSaveSettings = async () => {
    if (!settings) return;
    try {
      setIsSaving(true);
      setErrorMessage(null);
      setSaveSuccess(false);

      const res = await fetch("/api/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save settings");

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || "Could not save availability");
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddOverrideInterval = () => {
    setOverrideIntervals((prev) => [
      ...prev,
      { id: `ovr-slot-${Date.now()}`, startTime: "09:00", endTime: "12:00" },
    ]);
  };

  const handleRemoveOverrideInterval = (id: string) => {
    setOverrideIntervals((prev) => prev.filter((i) => i.id !== id));
  };

  const handleSaveOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!overrideDate) return;

    try {
      setIsSavingOverride(true);
      setErrorMessage(null);

      const payload = {
        date: overrideDate,
        isUnavailable: overrideUnavailable,
        reason: overrideReason.trim() || undefined,
        intervals: overrideUnavailable ? [] : overrideIntervals,
      };
      console.log(payload);

      const res = await fetch("/api/availability/overrides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Failed to save date override");

      setOverrides(data.overrides || []);
      setOverrideDate("");
      setOverrideReason("");
      setOverrideUnavailable(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to save date override");
    } finally {
      setIsSavingOverride(false);
    }
  };

  const handleDeleteOverride = async (id: string) => {
    try {
      const res = await fetch(`/api/availability/overrides?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete override");
      setOverrides(data.overrides || []);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to remove override");
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-neutral-500">
        <Loader2 className="size-8 animate-spin" />
        <p className="mt-3 text-sm">Loading availability settings...</p>
      </div>
    );
  }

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
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="flex items-center gap-2 text-xs font-medium h-9"
          >
            {isSaving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            <span>Save Availability</span>
          </Button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="size-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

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
          <span>Date Overrides ({overrides.length})</span>
        </button>
      </div>

      {activeTab === "weekly" && settings && (
        <div className="space-y-6">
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
                    onClick={() =>
                      setSettings({ ...settings, meetingDuration: duration })
                    }
                    className={cn(
                      "py-2 rounded-lg border text-xs font-medium transition-all text-center",
                      settings.meetingDuration === duration
                        ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white shadow-xs"
                        : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800",
                    )}
                  >
                    {duration} min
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
                value={settings.timezone}
                onChange={(e) =>
                  setSettings({ ...settings, timezone: e.target.value })
                }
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

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 divide-y divide-neutral-100 dark:divide-neutral-800 overflow-hidden">
            {daysList.map(({ key, label }) => {
              const schedule = settings.schedules[key];
              const isEnabled = schedule?.isEnabled ?? false;
              const intervals = schedule?.intervals ?? [];

              return (
                <div
                  key={key}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-950/30"
                >
                  <div className="flex items-center gap-3 w-44 shrink-0">
                    <input
                      type="checkbox"
                      id={`day-${key}`}
                      checked={isEnabled}
                      onChange={() => handleToggleDay(key)}
                      className="size-4 rounded border-neutral-300 dark:border-neutral-700 text-neutral-900 focus:ring-neutral-900 dark:focus:ring-white"
                    />
                    <label
                      htmlFor={`day-${key}`}
                      className={cn(
                        "text-xs sm:text-sm font-semibold cursor-pointer select-none",
                        isEnabled
                          ? "text-neutral-900 dark:text-neutral-100"
                          : "text-neutral-400 dark:text-neutral-600 line-through",
                      )}
                    >
                      {label}
                    </label>
                  </div>

                  <div className="flex-1 flex flex-col gap-2.5">
                    {!isEnabled ? (
                      <span className="text-xs text-neutral-400 italic py-1">
                        Unavailable
                      </span>
                    ) : (
                      intervals.map((interval) => (
                        <div
                          key={interval.id}
                          className="flex flex-wrap items-center gap-2 text-xs"
                        >
                          <input
                            type="time"
                            value={interval.startTime}
                            onChange={(e) =>
                              handleIntervalTimeChange(
                                key,
                                interval.id,
                                "startTime",
                                e.target.value,
                              )
                            }
                            className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
                          />
                          <span className="text-neutral-400 font-medium">
                            –
                          </span>
                          <input
                            type="time"
                            value={interval.endTime}
                            onChange={(e) =>
                              handleIntervalTimeChange(
                                key,
                                interval.id,
                                "endTime",
                                e.target.value,
                              )
                            }
                            className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
                          />

                          {intervals.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveInterval(key, interval.id)
                              }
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

                  {isEnabled && (
                    <div className="shrink-0">
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        onClick={() => handleAddInterval(key)}
                        className="flex items-center gap-1 text-[11px] text-neutral-600 dark:text-neutral-400 border border-dashed border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
                      >
                        <Plus className="size-3" />
                        <span>Add Interval</span>
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "overrides" && <DataOverrides />}
    </div>
  );
}
