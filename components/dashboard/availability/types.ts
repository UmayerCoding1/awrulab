import { DayOfWeek } from "@/moke-data/booking-data";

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
  slots: string[];
}

export const durations = [15, 30, 45, 60];

export const daysList: { key: DayOfWeek; label: string }[] = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
];

export const timezones = [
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
