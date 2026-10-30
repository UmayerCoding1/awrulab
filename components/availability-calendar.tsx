"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Clock,
  Globe,
  CalendarCheck2,
  CheckCircle2,
  Calendar as CalendarIcon,
  ChevronRight,
  AlertCircle,
  Loader2,
  User,
  Mail,
  FileText,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GeneratedSlot, Booking } from "@/moke-data/booking-data";
import { PrimaryButton } from "./primary-button";
import useAvailability, { useWeeklySchedule } from "@/hooks/useAvailability";
import axiosInstance from "@/lib/axios";

export interface Interval {
  date: string;
  startTime: string;
  endTime: string;
  id: string;
  scheduleId: string;
  slotId: string;
}

export interface WeeklyScheduleProps {
  id: string;
  day: string;
  intervals: Interval[];
  isEnabled: boolean;
  slots: any[];
}

export interface AvailabilityCalendarProps {
  onBookingComplete?: (booking: Booking) => void;
  className?: string;
  defaultTimezone?: string;
}

function generateSlotsFromInterval(
  startTime: string,
  endTime: string,
  durationMinutes: number
): GeneratedSlot[] {
  const slots: GeneratedSlot[] = [];
  if (!startTime || !endTime || durationMinutes <= 0) return slots;

  const [startH, startM] = startTime.split(":").map(Number);
  const [endH, endM] = endTime.split(":").map(Number);

  let currentMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;

  while (currentMinutes + durationMinutes <= endMinutes) {
    const sH = Math.floor(currentMinutes / 60);
    const sM = currentMinutes % 60;
    const eMinutes = currentMinutes + durationMinutes;
    const eH = Math.floor(eMinutes / 60);
    const eM = eMinutes % 60;

    const sStr = `${String(sH).padStart(2, "0")}:${String(sM).padStart(2, "0")}`;
    const eStr = `${String(eH).padStart(2, "0")}:${String(eM).padStart(2, "0")}`;

    slots.push({
      startTime: sStr,
      endTime: eStr,
      available: true,
    });

    currentMinutes += durationMinutes;
  }

  return slots;
}

function parseSlotEntry(
  rawSlot: any,
  duration: number
): GeneratedSlot[] {
  if (!rawSlot) return [];

  if (typeof rawSlot === "string") {
    if (rawSlot.includes("-")) {
      const [start, end] = rawSlot.split("-").map((t) => t.trim());
      return [
        {
          startTime: start,
          endTime: end,
          available: true,
        },
      ];
    }

    const start = rawSlot.trim();
    const [h, m] = start.split(":").map(Number);
    if (!isNaN(h) && !isNaN(m)) {
      const endTotalM = h * 60 + m + duration;
      const endH = Math.floor(endTotalM / 60);
      const endM = endTotalM % 60;
      const endTime = `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;

      return [
        {
          startTime: start,
          endTime,
          available: true,
        },
      ];
    }
  }

  if (typeof rawSlot === "object") {
    const startTime =
      typeof rawSlot.startTime === "string"
        ? rawSlot.startTime
        : typeof rawSlot.start === "string"
          ? rawSlot.start
          : typeof rawSlot.time === "string"
            ? rawSlot.time
            : typeof rawSlot.slot === "string"
              ? rawSlot.slot
              : undefined;

    let endTime =
      typeof rawSlot.endTime === "string"
        ? rawSlot.endTime
        : typeof rawSlot.end === "string"
          ? rawSlot.end
          : undefined;

    if (startTime) {
      if (startTime.includes("-")) {
        const [start, end] = startTime.split("-").map((t: string) => t.trim());
        return [
          {
            startTime: start,
            endTime: end,
            available: rawSlot.available !== false && !rawSlot.isBooked,
          },
        ];
      }

      if (endTime) {
        const [sh, sm] = startTime.split(":").map(Number);
        const [eh, em] = endTime.split(":").map(Number);
        if (!isNaN(sh) && !isNaN(sm) && !isNaN(eh) && !isNaN(em)) {
          const startMins = sh * 60 + sm;
          const endMins = eh * 60 + em;
          if (endMins - startMins > duration) {
            return generateSlotsFromInterval(startTime, endTime, duration);
          }
        }

        return [
          {
            startTime,
            endTime,
            available: rawSlot.available !== false && !rawSlot.isBooked,
          },
        ];
      }

      const [h, m] = startTime.split(":").map(Number);
      if (!isNaN(h) && !isNaN(m)) {
        const endTotalM = h * 60 + m + duration;
        const endH = Math.floor(endTotalM / 60);
        const endM = endTotalM % 60;
        const computedEnd = `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;

        return [
          {
            startTime,
            endTime: computedEnd,
            available: rawSlot.available !== false && !rawSlot.isBooked,
          },
        ];
      }
    }
  }

  return [];
}

export function AvailabilityCalendar({
  onBookingComplete,
  className,
  defaultTimezone = "Asia/Dhaka",
}: AvailabilityCalendarProps) {
  const { availabilitySettings } = useAvailability();
  const {
    weeklySchedule,
    dateOverrides,
    isPending: isLoadingSchedule,
  } = useWeeklySchedule();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [timeSlots, setTimeSlots] = useState<GeneratedSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<GeneratedSlot | null>(null);
  const [timezone, setTimezone] = useState<string>(defaultTimezone);
  const [meetingDuration, setMeetingDuration] = useState<number>(30);

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [step, setStep] = useState<"slot" | "details" | "confirmed">("slot");

  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [clientNotes, setClientNotes] = useState<string>("");
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(
    null
  );

  useEffect(() => {
    if (availabilitySettings && typeof availabilitySettings === "object") {
      if (availabilitySettings.meetingDuration) {
        setMeetingDuration(availabilitySettings.meetingDuration);
      }
      if (availabilitySettings.timezone) {
        setTimezone(availabilitySettings.timezone);
      }
    }
  }, [availabilitySettings]);

  const formatDateString = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const getDayName = (date: Date): string => {
    return date.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
  };

  const isDateAvailable = useCallback(
    (date: Date): boolean => {
      if (!weeklySchedule || !Array.isArray(weeklySchedule)) return false;

      const dateStr = formatDateString(date);
      const override = dateOverrides?.find((o: any) => o.date === dateStr);
      if (override) {
        return !override.isUnavailable;
      }

      const dayName = getDayName(date);
      const daySchedule = weeklySchedule.find(
        (s: WeeklyScheduleProps) => s.day?.toLowerCase() === dayName
      );

      if (!daySchedule || !daySchedule.isEnabled) {
        return false;
      }

      const hasSlots =
        Array.isArray(daySchedule.slots) && daySchedule.slots.length > 0;
      const hasIntervals =
        Array.isArray(daySchedule.intervals) && daySchedule.intervals.length > 0;

      return Boolean(hasSlots || hasIntervals);
    },
    [weeklySchedule, dateOverrides]
  );

  const isDateDisabled = useCallback(
    (date: Date): boolean => {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const target = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      );

      if (target < today) return true;
      return !isDateAvailable(date);
    },
    [isDateAvailable]
  );

  const generateSlotsForDate = useCallback(
    (date: Date): GeneratedSlot[] => {
      if (!weeklySchedule || !Array.isArray(weeklySchedule)) return [];

      const dateStr = formatDateString(date);
      const override = dateOverrides?.find((o: any) => o.date === dateStr);

      let slotsList: GeneratedSlot[] = [];

      const now = new Date();
      const isToday =
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth() &&
        date.getDate() === now.getDate();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      if (override) {
        if (override.isUnavailable) {
          return [];
        }
        if (Array.isArray(override.intervals) && override.intervals.length > 0) {
          for (const interval of override.intervals) {
            const generated = generateSlotsFromInterval(
              interval.startTime,
              interval.endTime,
              meetingDuration
            );
            slotsList.push(...generated);
          }
        }
      } else {
        const dayName = getDayName(date);
        const daySchedule = weeklySchedule.find(
          (s: WeeklyScheduleProps) => s.day?.toLowerCase() === dayName
        );

        if (!daySchedule || !daySchedule.isEnabled) {
          return [];
        }

        if (Array.isArray(daySchedule.slots) && daySchedule.slots.length > 0) {
          for (const rawSlot of daySchedule.slots) {
            const parsed = parseSlotEntry(rawSlot, meetingDuration);
            slotsList.push(...parsed);
          }
        }

        if (
          slotsList.length === 0 &&
          Array.isArray(daySchedule.intervals) &&
          daySchedule.intervals.length > 0
        ) {
          for (const interval of daySchedule.intervals) {
            const generated = generateSlotsFromInterval(
              interval.startTime,
              interval.endTime,
              meetingDuration
            );
            slotsList.push(...generated);
          }
        }
      }

      if (isToday) {
        slotsList = slotsList.map((slot) => {
          const [h, m] = slot.startTime.split(":").map(Number);
          const slotMinutes = h * 60 + m;
          if (slotMinutes <= currentMinutes) {
            return { ...slot, available: false };
          }
          return slot;
        });
      }

      return slotsList;
    },
    [weeklySchedule, dateOverrides, meetingDuration]
  );

  useEffect(() => {
    if (selectedDate) {
      const slots = generateSlotsForDate(selectedDate);
      setTimeSlots(slots);
    } else {
      setTimeSlots([]);
      setSelectedSlot(null);
    }
  }, [selectedDate, generateSlotsForDate]);

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    setSelectedDate(date);
    setSelectedSlot(null);
    setStep("slot");
    setErrorMessage(null);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot) return;

    if (!clientName.trim() || !clientEmail.trim()) {
      setErrorMessage("Name and email are required.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      const dateStr = formatDateString(selectedDate);
      const [startH, startM] = selectedSlot.startTime.split(":").map(Number);
      const [endH, endM] = selectedSlot.endTime.split(":").map(Number);

      const startDateTime = new Date(selectedDate);
      startDateTime.setHours(startH, startM, 0, 0);

      const endDateTime = new Date(selectedDate);
      endDateTime.setHours(endH, endM, 0, 0);

      const payload = {
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        date: dateStr,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        startDateTimeUtc: startDateTime.toISOString(),
        endDateTimeUtc: endDateTime.toISOString(),
        timezone,
        notes: clientNotes.trim() || undefined,
      };

      let bookingResult: Booking;
      try {
        const response: any = await axiosInstance.post("/bookings", payload);
        bookingResult = response?.booking || response;
      } catch {
        bookingResult = {
          id: `book-${Date.now()}`,
          clientName: payload.clientName,
          clientEmail: payload.clientEmail,
          date: payload.date,
          startTime: payload.startTime,
          endTime: payload.endTime,
          startDateTimeUtc: payload.startDateTimeUtc,
          endDateTimeUtc: payload.endDateTimeUtc,
          timezone: payload.timezone,
          status: "CONFIRMED",
          notes: payload.notes,
          createdAt: new Date().toISOString(),
        };
      }

      setConfirmedBooking(bookingResult);
      setStep("confirmed");
      if (onBookingComplete) {
        onBookingComplete(bookingResult);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to complete booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetBooking = () => {
    setSelectedSlot(null);
    setStep("slot");
    setConfirmedBooking(null);
    setErrorMessage(null);
    if (selectedDate) {
      const slots = generateSlotsForDate(selectedDate);
      setTimeSlots(slots);
    }
  };
  console.log('timeSlots', weeklySchedule);
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm overflow-hidden",
        className
      )}
    >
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

      {step === "confirmed" && confirmedBooking ? (
        <div className="p-8 flex flex-col items-center justify-center text-center space-y-5 animate-in fade-in duration-300">
          <div className="h-16 w-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="size-9" />
          </div>

          <div className="space-y-1.5 max-w-md">
            <h4 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              Meeting Confirmed!
            </h4>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              A calendar invitation has been reserved for you. We look forward
              to talking with you.
            </p>
          </div>

          <div className="w-full max-w-md rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-950/50 p-4 text-left space-y-2.5 text-xs text-neutral-700 dark:text-neutral-300">
            <div className="flex items-center gap-2 font-medium text-sm text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              <CalendarIcon className="size-4 text-neutral-500" />
              <span>
                {new Date(confirmedBooking.date).toLocaleDateString(undefined, {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Time:</span>
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {confirmedBooking.startTime} - {confirmedBooking.endTime}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Timezone:</span>
              <span>{confirmedBooking.timezone}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Client:</span>
              <span className="font-medium text-neutral-900 dark:text-neutral-100">
                {confirmedBooking.clientName} ({confirmedBooking.clientEmail})
              </span>
            </div>
          </div>

          <Button
            onClick={resetBooking}
            variant="outline"
            className="flex items-center gap-2 mt-2"
          >
            <RotateCcw className="size-4" />
            Book Another Time
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-100 dark:divide-neutral-800">
          <div className="lg:col-span-7 p-6 flex flex-col items-center">
            <div className="w-full max-w-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide uppercase text-neutral-500 dark:text-neutral-400">
                  Select a Date
                </span>
                {isLoadingSchedule && (
                  <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                    <Loader2 className="size-3 animate-spin" />
                    Updating...
                  </span>
                )}
              </div>

              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                disabled={isDateDisabled}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-none w-full"
                classNames={{
                  root: "w-full",
                  months: "w-full",
                  month: "w-full",
                  month_grid: "w-full border-collapse mt-2",
                  weekdays: "flex justify-between w-full mb-1",
                  weekday:
                    "w-9 text-center text-[0.75rem] font-medium text-neutral-400 dark:text-neutral-500 uppercase",
                  week: "flex justify-between w-full mt-1.5",
                  day: "relative p-0 text-center text-xs focus-within:relative focus-within:z-20",
                }}
              />

              <div className="mt-4 flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-neutral-900 dark:bg-white" />
                  Available Day
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  Unavailable / Passed
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 flex flex-col justify-between min-h-[380px]">
            {step === "slot" ? (
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800 mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {selectedDate
                        ? selectedDate.toLocaleDateString(undefined, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })
                        : "Select a Date First"}
                    </h4>
                    <p className="text-xs text-neutral-500">
                      {selectedDate
                        ? "Pick an available start time"
                        : "Available slots will appear here"}
                    </p>
                  </div>
                </div>

                {errorMessage && (
                  <div className="mb-3 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {!selectedDate ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-neutral-400 dark:text-neutral-600 space-y-2">
                    <CalendarIcon className="size-8 stroke-[1.5]" />
                    <p className="text-xs font-medium">
                      Select an available date on the calendar to see available
                      time slots.
                    </p>
                  </div>
                ) : isLoadingSchedule ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-6 text-neutral-400 space-y-2">
                    <Loader2 className="size-6 animate-spin text-neutral-600 dark:text-neutral-400" />
                    <p className="text-xs">Loading available slots...</p>
                  </div>
                ) : timeSlots.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-neutral-500 space-y-2">
                    <Clock className="size-8 stroke-[1.5] text-neutral-400" />
                    <p className="text-xs font-medium">
                      No available slots remaining for this date.
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto max-h-[290px] pr-1 space-y-2 scrollbar-hide">
                    {timeSlots.map((slot) => {
                      const isSelected =
                        selectedSlot?.startTime === slot.startTime &&
                        selectedSlot?.endTime === slot.endTime;

                      return (
                        <button
                          key={`${slot.startTime}-${slot.endTime}`}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedSlot(slot)}
                          className={cn(
                            "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all text-left",
                            isSelected
                              ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white shadow-xs"
                              : slot.available
                                ? "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 cursor-pointer"
                                : "bg-neutral-50/70 dark:bg-neutral-900/40 border-neutral-100 dark:border-neutral-800 text-neutral-400 dark:text-neutral-600 cursor-not-allowed line-through"
                          )}
                        >
                          <span className="flex items-center gap-2">
                            <Clock className="size-3.5 opacity-70" />
                            <span>
                              {slot.startTime} – {slot.endTime}
                            </span>
                          </span>

                          <span className="text-[11px] font-normal opacity-80">
                            {slot.available ? "Available" : "Booked"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 mt-auto">
                  <PrimaryButton
                    disabled={!selectedSlot}
                    onClick={() => setStep("details")}
                    className="w-full flex items-center justify-center gap-2 h-10 font-medium"
                  >
                    <span>Continue to Details</span>
                    <ChevronRight className="size-4" />
                  </PrimaryButton>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                className="flex flex-col h-full justify-between animate-in fade-in duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        Enter Your Details
                      </h4>
                      <p className="text-xs text-neutral-500">
                        {selectedDate?.toLocaleDateString(undefined, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        at {selectedSlot?.startTime} – {selectedSlot?.endTime}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep("slot")}
                      className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 underline underline-offset-2 cursor-pointer"
                    >
                      Change slot
                    </button>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="size-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <Label
                        htmlFor="clientName"
                        className="text-xs font-medium"
                      >
                        Your Name *
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 size-4 text-neutral-400" />
                        <Input
                          id="clientName"
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Alex Morgan"
                          className="pl-9 h-9 text-xs bg-neutral-50/50 dark:bg-neutral-950/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor="clientEmail"
                        className="text-xs font-medium"
                      >
                        Your Email *
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 size-4 text-neutral-400" />
                        <Input
                          id="clientEmail"
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="pl-9 h-9 text-xs bg-neutral-50/50 dark:bg-neutral-950/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor="clientNotes"
                        className="text-xs font-medium"
                      >
                        Project Topic / Notes (Optional)
                      </Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-2.5 size-4 text-neutral-400" />
                        <Input
                          id="clientNotes"
                          type="text"
                          value={clientNotes}
                          onChange={(e) => setClientNotes(e.target.value)}
                          placeholder="Web development, AI agents, etc."
                          className="pl-9 h-9 text-xs bg-neutral-50/50 dark:bg-neutral-950/50"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep("slot")}
                    className="flex-1 h-10 text-xs"
                    disabled={isSubmitting}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-[2] h-10 text-xs font-medium flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        <span>Confirming...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm Booking</span>
                        <CheckCircle2 className="size-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
