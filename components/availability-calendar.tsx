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

export interface AvailabilityCalendarProps {
  onBookingComplete?: (booking: Booking) => void;
  className?: string;
  defaultTimezone?: string;
}

export function AvailabilityCalendar({
  onBookingComplete,
  className,
  defaultTimezone = "Asia/Dhaka",
}: AvailabilityCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [timeSlots, setTimeSlots] = useState<GeneratedSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<GeneratedSlot | null>(null);
  const [timezone, setTimezone] = useState<string>(defaultTimezone);
  const [meetingDuration, setMeetingDuration] = useState<number>(30);

  const [isLoadingMonth, setIsLoadingMonth] = useState<boolean>(false);
  const [isLoadingSlots, setIsLoadingSlots] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [step, setStep] = useState<"slot" | "details" | "confirmed">("slot");

  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [clientNotes, setClientNotes] = useState<string>("");
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(
    null,
  );

  const formatDateString = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const formatMonthParam = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
  };

  const fetchMonthAvailability = useCallback(async (monthDate: Date) => {
    try {
      setIsLoadingMonth(true);
      const monthStr = formatMonthParam(monthDate);
      const res = await fetch(`/api/availability?month=${monthStr}`);
      if (!res.ok) throw new Error("Failed to load availability");
      const data = await res.json();
      setAvailableDates(data.availableDates || []);
      if (data.timezone) setTimezone(data.timezone);
      if (data.duration) setMeetingDuration(data.duration);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingMonth(false);
    }
  }, []);

  const fetchSlotsForDate = useCallback(async (date: Date) => {
    try {
      setIsLoadingSlots(true);
      setErrorMessage(null);
      setSelectedSlot(null);
      const dateStr = formatDateString(date);
      const res = await fetch(`/api/availability?date=${dateStr}`);
      if (!res.ok) throw new Error("Failed to load time slots");
      const data = await res.json();
      setTimeSlots(data.slots || []);
      if (data.duration) setMeetingDuration(data.duration);
      if (data.timezone) setTimezone(data.timezone);
    } catch (err) {
      setErrorMessage("Could not load time slots for this date.");
      setTimeSlots([]);
    } finally {
      setIsLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    fetchMonthAvailability(currentMonth);
  }, [currentMonth, fetchMonthAvailability]);

  useEffect(() => {
    if (selectedDate) {
      fetchSlotsForDate(selectedDate);
    } else {
      setTimeSlots([]);
      setSelectedSlot(null);
    }
  }, [selectedDate, fetchSlotsForDate]);

  const isDateAvailable = (date: Date): boolean => {
    const dStr = formatDateString(date);
    return availableDates.includes(dStr);
  };

  const isDateDisabled = (date: Date): boolean => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );

    if (target < today) return true;
    return !isDateAvailable(date);
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    setSelectedDate(date);
    setStep("slot");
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
      const payload = {
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        date: dateStr,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        timezone,
        notes: clientNotes.trim() || undefined,
      };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to confirm booking");
      }

      setConfirmedBooking(data.booking);
      setStep("confirmed");
      if (onBookingComplete) {
        onBookingComplete(data.booking);
      }
      fetchSlotsForDate(selectedDate);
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
      fetchSlotsForDate(selectedDate);
    }
  };

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm overflow-hidden",
        className,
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
                {isLoadingMonth && (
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
                ) : isLoadingSlots ? (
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
                                ? "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800/60"
                                : "bg-neutral-50/70 dark:bg-neutral-900/40 border-neutral-100 dark:border-neutral-800 text-neutral-400 dark:text-neutral-600 cursor-not-allowed line-through",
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
                      className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 underline underline-offset-2"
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
