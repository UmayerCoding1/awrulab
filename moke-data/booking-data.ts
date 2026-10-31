export type DayOfWeek =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface TimeInterval {
  id: string;
  startTime: string;
  endTime: string;
}

export interface DaySchedule {
  day: DayOfWeek;
  isEnabled: boolean;
  intervals: TimeInterval[];
}

export interface AvailabilitySettings {
  meetingDuration: number;
  timezone: string;
  schedules: Record<DayOfWeek, DaySchedule>;
}

export interface DateOverride {
  id: string;
  date: string;
  isUnavailable: boolean;
  intervals: TimeInterval[];
  reason?: string;
}

export type BookingStatus = "CONFIRMED" | "CANCELLED";

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  startDateTimeUtc: string;
  endDateTimeUtc: string;
  timezone: string;
  type: "MEETING" | "MESSAGE";
  status: BookingStatus;
  notes?: string;
  createdAt: string;
}

export interface GeneratedSlot {
  startTime: string;
  endTime: string;
  available: boolean;
  conflictReason?: string;
}

export interface DateOverrideType {
  id: string;
  date: string;
  isUnavailable: boolean;
  reason?: string;
  createdAt: string;
  updatedAt: string;
}

