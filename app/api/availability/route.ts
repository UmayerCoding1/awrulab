import { NextRequest, NextResponse } from "next/server";
import {
  getAvailabilitySettings,
  updateAvailabilitySettings,
  getDateOverrides,
  generateDateSlots,
  AvailabilitySettings,
  isDateSelectable,
} from "@/moke-data/booking-data";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const dateParam = searchParams.get("date");
    const monthParam = searchParams.get("month");

    const settings = getAvailabilitySettings();
    const overrides = getDateOverrides();

    if (dateParam) {
      const slots = generateDateSlots(dateParam, settings, overrides);
      const [year, month, day] = dateParam.split("-").map(Number);
      const dateObj = new Date(year, month - 1, day);
      const selectable = isDateSelectable(dateObj, settings, overrides);

      return NextResponse.json({
        date: dateParam,
        isAvailable: selectable && slots.some((s) => s.available),
        slots,
        duration: settings.meetingDuration,
        timezone: settings.timezone,
      });
    }

    if (monthParam) {
      const [yearStr, monthStr] = monthParam.split("-");
      const year = parseInt(yearStr, 10);
      const month = parseInt(monthStr, 10);
      const daysInMonth = new Date(year, month, 0).getDate();

      const availableDates: string[] = [];

      for (let day = 1; day <= daysInMonth; day++) {
        const dStr = `${year}-${String(month).padStart(2, "0")}-${String(
          day
        ).padStart(2, "0")}`;
        const dateObj = new Date(year, month - 1, day);
        if (isDateSelectable(dateObj, settings, overrides)) {
          const slots = generateDateSlots(dStr, settings, overrides);
          if (slots.some((s) => s.available)) {
            availableDates.push(dStr);
          }
        }
      }

      return NextResponse.json({
        month: monthParam,
        availableDates,
        duration: settings.meetingDuration,
        timezone: settings.timezone,
      });
    }

    return NextResponse.json({
      settings,
      overrides,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch availability" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AvailabilitySettings;
    if (!body || !body.schedules || !body.meetingDuration) {
      return NextResponse.json(
        { error: "Invalid availability settings payload" },
        { status: 400 }
      );
    }

    const updated = updateAvailabilitySettings(body);
    return NextResponse.json({
      success: true,
      settings: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update availability settings" },
      { status: 500 }
    );
  }
}
