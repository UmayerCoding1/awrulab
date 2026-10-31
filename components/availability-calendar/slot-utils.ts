import { GeneratedSlot } from "@/moke-data/booking-data";

export function generateSlotsFromInterval(
  startTime: string,
  endTime: string,
  durationMinutes: number,
  gapMinutes: number = 0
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

    currentMinutes += durationMinutes + gapMinutes;
  }

  return slots;
}

export function parseSlotEntry(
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

export function formatDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDayName(date: Date): string {
  return date.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
}
