import { Booking } from "@/moke-data/booking-data";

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

export type BookingStep = "slot" | "details" | "confirmed";
