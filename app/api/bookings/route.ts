import { NextRequest, NextResponse } from "next/server";
import {
  getBookings,
  addBooking,
  updateBookingStatus,
  getAvailabilitySettings,
  getDateOverrides,
  generateDateSlots,
  Booking,
  BookingStatus,
} from "@/moke-data/booking-data";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");
    const status = searchParams.get("status") as BookingStatus | null;

    let bookings = getBookings();

    if (date) {
      bookings = bookings.filter((b) => b.date === date);
    }

    if (status) {
      bookings = bookings.filter((b) => b.status === status);
    }

    const stats = {
      total: bookings.length,
      confirmed: bookings.filter((b) => b.status === "CONFIRMED").length,
      cancelled: bookings.filter((b) => b.status === "CANCELLED").length,
    };

    return NextResponse.json({
      bookings,
      stats,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      clientName,
      clientEmail,
      date,
      startTime,
      endTime,
      timezone = "Asia/Dhaka",
      notes,
    } = body;

    if (!clientName || !clientEmail || !date || !startTime || !endTime) {
      return NextResponse.json(
        { error: "Client name, email, date, start time, and end time are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(clientEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    const settings = getAvailabilitySettings();
    const overrides = getDateOverrides();
    const availableSlots = generateDateSlots(date, settings, overrides);

    const targetSlot = availableSlots.find(
      (s) => s.startTime === startTime && s.endTime === endTime
    );

    if (!targetSlot) {
      return NextResponse.json(
        { error: "The selected time slot does not exist in the working schedule" },
        { status: 400 }
      );
    }

    if (!targetSlot.available) {
      return NextResponse.json(
        {
          error:
            "This time slot has already been booked. Please choose another time slot.",
        },
        { status: 409 }
      );
    }

    const startDateTimeUtc = new Date(`${date}T${startTime}:00Z`).toISOString();
    const endDateTimeUtc = new Date(`${date}T${endTime}:00Z`).toISOString();

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim().toLowerCase(),
      date,
      startTime,
      endTime,
      startDateTimeUtc,
      endDateTimeUtc,
      timezone,
      status: "CONFIRMED",
      notes: notes ? notes.trim() : undefined,
      createdAt: new Date().toISOString(),
    };

    const saved = addBooking(newBooking);

    return NextResponse.json(
      {
        success: true,
        booking: saved,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process booking" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body as { id: string; status: BookingStatus };

    if (!id || !status) {
      return NextResponse.json(
        { error: "Booking ID and status are required" },
        { status: 400 }
      );
    }

    const updated = updateBookingStatus(id, status);
    if (!updated) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      booking: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update booking status" },
      { status: 500 }
    );
  }
}
