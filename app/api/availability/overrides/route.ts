import { NextRequest, NextResponse } from "next/server";
import {
  getDateOverrides,
  setDateOverride,
  removeDateOverride,
  DateOverride,
} from "@/moke-data/booking-data";

export async function GET() {
  try {
    const overrides = getDateOverrides();
    return NextResponse.json({ overrides });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch date overrides" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<DateOverride>;
    if (!body.date) {
      return NextResponse.json(
        { error: "Date is required" },
        { status: 400 }
      );
    }

    const override: DateOverride = {
      id: body.id || `ovr-${Date.now()}`,
      date: body.date,
      isUnavailable: body.isUnavailable ?? true,
      intervals: body.intervals || [],
      reason: body.reason || "",
    };

    const updatedOverrides = setDateOverride(override);
    return NextResponse.json({
      success: true,
      override,
      overrides: updatedOverrides,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save date override" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Override ID is required" },
        { status: 400 }
      );
    }

    const updated = removeDateOverride(id);
    return NextResponse.json({
      success: true,
      overrides: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to remove date override" },
      { status: 500 }
    );
  }
}
