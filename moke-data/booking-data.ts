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

export const initialAvailabilitySettings: AvailabilitySettings = {
  meetingDuration: 30,
  timezone: "Asia/Dhaka",
  schedules: {
    monday: {
      day: "monday",
      isEnabled: true,
      intervals: [
        { id: "mon-1", startTime: "09:00", endTime: "12:00" },
        { id: "mon-2", startTime: "14:00", endTime: "18:00" },
      ],
    },
    tuesday: {
      day: "tuesday",
      isEnabled: true,
      intervals: [
        { id: "tue-1", startTime: "09:00", endTime: "12:00" },
        { id: "tue-2", startTime: "14:00", endTime: "18:00" },
      ],
    },
    wednesday: {
      day: "wednesday",
      isEnabled: true,
      intervals: [
        { id: "wed-1", startTime: "09:00", endTime: "12:00" },
        { id: "wed-2", startTime: "14:00", endTime: "18:00" },
      ],
    },
    thursday: {
      day: "thursday",
      isEnabled: true,
      intervals: [
        { id: "thu-1", startTime: "09:00", endTime: "12:00" },
        { id: "thu-2", startTime: "14:00", endTime: "18:00" },
      ],
    },
    friday: {
      day: "friday",
      isEnabled: true,
      intervals: [
        { id: "fri-1", startTime: "09:00", endTime: "12:00" },
        { id: "fri-2", startTime: "14:00", endTime: "17:00" },
      ],
    },
    saturday: {
      day: "saturday",
      isEnabled: true,
      intervals: [
        { id: "sat-1", startTime: "10:00", endTime: "14:00" },
      ],
    },
    sunday: {
      day: "sunday",
      isEnabled: false,
      intervals: [
        { id: "sun-1", startTime: "09:00", endTime: "17:00" },
      ],
    },
  },
};

export const initialDateOverrides: DateOverride[] = [
  {
    id: "ovr-1",
    date: "2026-10-25",
    isUnavailable: true,
    intervals: [],
    reason: "Company Team Retreat",
  },
  {
    id: "ovr-2",
    date: "2026-10-26",
    isUnavailable: false,
    intervals: [{ id: "ovr-2-1", startTime: "13:00", endTime: "17:00" }],
    reason: "Half Day Afternoon Session",
  },
];

export const initialBookings: Booking[] = [
  {
    id: "bk-101",
    clientName: "Alex Morgan",
    clientEmail: "alex.morgan@fintechlabs.io",
    date: "2026-10-20",
    startTime: "10:00",
    endTime: "10:30",
    startDateTimeUtc: "2026-10-20T04:00:00.000Z",
    endDateTimeUtc: "2026-10-20T04:30:00.000Z",
    timezone: "Asia/Dhaka",
    status: "CONFIRMED",
    notes: "Discussion on full-stack web app development.",
    createdAt: "2026-10-18T10:15:00.000Z",
  },
  {
    id: "bk-102",
    clientName: "Sophia Chen",
    clientEmail: "sophia@solargrid.co",
    date: "2026-10-20",
    startTime: "14:30",
    endTime: "15:00",
    startDateTimeUtc: "2026-10-20T08:30:00.000Z",
    endDateTimeUtc: "2026-10-20T09:00:00.000Z",
    timezone: "Asia/Dhaka",
    status: "CONFIRMED",
    notes: "AI agents integration consultation.",
    createdAt: "2026-10-19T06:40:00.000Z",
  },
  {
    id: "bk-103",
    clientName: "Tariq Al-Mansoor",
    clientEmail: "tariq@mena-ventures.com",
    date: "2026-10-21",
    startTime: "11:00",
    endTime: "11:30",
    startDateTimeUtc: "2026-10-21T05:00:00.000Z",
    endDateTimeUtc: "2026-10-21T05:30:00.000Z",
    timezone: "Asia/Dhaka",
    status: "CONFIRMED",
    notes: "Workflow automation audit.",
    createdAt: "2026-10-19T08:20:00.000Z",
  },
];

declare global {
  var __awrulabBookingStore: {
    availability: AvailabilitySettings;
    overrides: DateOverride[];
    bookings: Booking[];
  } | undefined;
}

const store = globalThis.__awrulabBookingStore ?? {
  availability: initialAvailabilitySettings,
  overrides: initialDateOverrides,
  bookings: initialBookings,
};

if (process.env.NODE_ENV !== "production") {
  globalThis.__awrulabBookingStore = store;
}

export const getAvailabilitySettings = (): AvailabilitySettings => {
  return store.availability;
};

export const updateAvailabilitySettings = (
  updated: AvailabilitySettings
): AvailabilitySettings => {
  store.availability = updated;
  return store.availability;
};

export const getDateOverrides = (): DateOverride[] => {
  return store.overrides;
};

export const setDateOverride = (override: DateOverride): DateOverride[] => {
  const existingIdx = store.overrides.findIndex((o) => o.date === override.date);
  if (existingIdx >= 0) {
    store.overrides[existingIdx] = override;
  } else {
    store.overrides.push(override);
  }
  return store.overrides;
};

export const removeDateOverride = (id: string): DateOverride[] => {
  store.overrides = store.overrides.filter((o) => o.id !== id);
  return store.overrides;
};

export const getBookings = (): Booking[] => {
  return store.bookings;
};

export const addBooking = (booking: Booking): Booking => {
  store.bookings.unshift(booking);
  return booking;
};

export const updateBookingStatus = (
  id: string,
  status: BookingStatus
): Booking | null => {
  const booking = store.bookings.find((b) => b.id === id);
  if (booking) {
    booking.status = status;
    return booking;
  }
  return null;
};

export const parseMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

export const formatMinutes = (minutes: number): string => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

export const getDayOfWeekFromDate = (dateStr: string): DayOfWeek => {
  const [year, month, day] = dateStr.split("-").map(Number);
  const dateObj = new Date(year, month - 1, day);
  const dayIndex = dateObj.getDay();
  const days: DayOfWeek[] = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  return days[dayIndex];
};

export const generateDateSlots = (
  dateStr: string,
  settings: AvailabilitySettings = store.availability,
  overrides: DateOverride[] = store.overrides,
  bookings: Booking[] = store.bookings
): GeneratedSlot[] => {
  const override = overrides.find((o) => o.date === dateStr);
  let isAvailable = true;
  let activeIntervals: TimeInterval[] = [];

  if (override) {
    if (override.isUnavailable) {
      return [];
    }
    isAvailable = true;
    activeIntervals = override.intervals;
  } else {
    const dayOfWeek = getDayOfWeekFromDate(dateStr);
    const daySchedule = settings.schedules[dayOfWeek];
    if (!daySchedule || !daySchedule.isEnabled) {
      return [];
    }
    activeIntervals = daySchedule.intervals;
  }

  if (!activeIntervals || activeIntervals.length === 0) {
    return [];
  }

  const duration = settings.meetingDuration || 30;
  const activeBookings = bookings.filter(
    (b) => b.date === dateStr && b.status === "CONFIRMED"
  );

  const slots: GeneratedSlot[] = [];

  for (const interval of activeIntervals) {
    const startM = parseMinutes(interval.startTime);
    const endM = parseMinutes(interval.endTime);

    for (let cur = startM; cur + duration <= endM; cur += duration) {
      const slotStart = formatMinutes(cur);
      const slotEnd = formatMinutes(cur + duration);

      const hasConflict = activeBookings.some((booking) => {
        const bStart = parseMinutes(booking.startTime);
        const bEnd = parseMinutes(booking.endTime);
        const sStart = cur;
        const sEnd = cur + duration;
        return Math.max(sStart, bStart) < Math.min(sEnd, bEnd);
      });

      slots.push({
        startTime: slotStart,
        endTime: slotEnd,
        available: !hasConflict,
        conflictReason: hasConflict ? "Already booked" : undefined,
      });
    }
  }

  return slots;
};

export const isDateSelectable = (
  date: Date,
  settings: AvailabilitySettings = store.availability,
  overrides: DateOverride[] = store.overrides
): boolean => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  if (checkDate < today) {
    return false;
  }

  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const dateStr = `${y}-${m}-${d}`;

  const override = overrides.find((o) => o.date === dateStr);
  if (override) {
    return !override.isUnavailable && override.intervals.length > 0;
  }

  const dayOfWeek = getDayOfWeekFromDate(dateStr);
  const daySchedule = settings.schedules[dayOfWeek];
  return Boolean(
    daySchedule && daySchedule.isEnabled && daySchedule.intervals.length > 0
  );
};
