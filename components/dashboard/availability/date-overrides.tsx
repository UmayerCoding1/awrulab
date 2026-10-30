'use client';

import React, { useState } from "react";
import { useWeeklySchedule } from "@/hooks/useAvailability";
import { TimeInterval } from "@/moke-data/booking-data";
import { DateOverrideForm } from "./date-override-form";
import { DateOverrideList } from "./date-override-list";

export const DateOverrides = () => {
  const [overrideDate, setOverrideDate] = useState<string>("");
  const [overrideUnavailable, setOverrideUnavailable] = useState<boolean>(true);
  const [overrideReason, setOverrideReason] = useState<string>("");
  const [overrideIntervals, setOverrideIntervals] = useState<TimeInterval[]>([
    { id: "ovr-init", startTime: "09:00", endTime: "17:00" },
  ]);
  const { dateOverrides: overrides } = useWeeklySchedule();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <DateOverrideForm
        overrideDate={overrideDate}
        setOverrideDate={setOverrideDate}
        overrideUnavailable={overrideUnavailable}
        setOverrideUnavailable={setOverrideUnavailable}
        overrideReason={overrideReason}
        setOverrideReason={setOverrideReason}
        overrideIntervals={overrideIntervals}
        setOverrideIntervals={setOverrideIntervals}
      />

      <DateOverrideList overrides={overrides || []} />
    </div>
  );
};