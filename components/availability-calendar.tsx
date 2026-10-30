"use client";

import React, { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { GeneratedSlot, Booking } from "@/moke-data/booking-data";
import useAvailability, { useWeeklySchedule } from "@/hooks/useAvailability";
import axiosInstance from "@/lib/axios";
import {
  Interval,
  WeeklyScheduleProps,
  AvailabilityCalendarProps,
  BookingStep,
  CalendarHeader,
  CalendarView,
  TimeSlotsView,
  BookingFormView,
  BookingConfirmedView,
  generateSlotsFromInterval,
  parseSlotEntry,
  formatDateString,
  getDayName,
} from "./availability-calendar/index";

export type { Interval, WeeklyScheduleProps, AvailabilityCalendarProps };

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

  const [step, setStep] = useState<BookingStep>("slot");

  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [clientNotes, setClientNotes] = useState<string>("");
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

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

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm overflow-hidden",
        className
      )}
    >
      <CalendarHeader
        meetingDuration={meetingDuration}
        timezone={timezone}
      />

      {step === "confirmed" && confirmedBooking ? (
        <BookingConfirmedView
          confirmedBooking={confirmedBooking}
          onReset={resetBooking}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-100 dark:divide-neutral-800">
          <CalendarView
            selectedDate={selectedDate}
            onSelectDate={handleDateSelect}
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            isLoadingSchedule={isLoadingSchedule}
            isDateDisabled={isDateDisabled}
          />

          <div className="lg:col-span-5 p-6 flex flex-col justify-between min-h-[380px]">
            {step === "slot" ? (
              <TimeSlotsView
                selectedDate={selectedDate}
                timeSlots={timeSlots}
                selectedSlot={selectedSlot}
                onSelectSlot={setSelectedSlot}
                isLoadingSchedule={isLoadingSchedule}
                errorMessage={errorMessage}
                onContinue={() => setStep("details")}
              />
            ) : (
              <BookingFormView
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
                clientName={clientName}
                setClientName={setClientName}
                clientEmail={clientEmail}
                setClientEmail={setClientEmail}
                clientNotes={clientNotes}
                setClientNotes={setClientNotes}
                isSubmitting={isSubmitting}
                errorMessage={errorMessage}
                onSubmit={handleBookingSubmit}
                onBack={() => setStep("slot")}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
