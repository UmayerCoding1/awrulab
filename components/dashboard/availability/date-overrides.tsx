'use client';

import React, { useState } from "react";
import { useWeeklySchedule } from "@/hooks/useAvailability";
import { TimeInterval } from "@/moke-data/booking-data";
import { DateOverrideForm } from "./date-override-form";
import { DateOverrideList } from "./date-override-list";
import { useToast } from "@/provider/toster-provider";
import axiosInstance from "@/lib/axios";

export const DateOverrides = () => {
  const [overrideDate, setOverrideDate] = useState<string>("");
  const [overrideUnavailable, setOverrideUnavailable] = useState<boolean>(true);
  const [overrideReason, setOverrideReason] = useState<string>("");
  const { dateOverrides: overrides, refetch } = useWeeklySchedule();
  const { showToast } = useToast();

  const handleOverideSublit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      date: overrideDate,
      isUnavailable: overrideUnavailable,
      reason: overrideReason,
    };

    if (payload.date === "") {
      return showToast({
        title: "Please select a date",
        variant: "error",
        duration: 2000,
      })
    }

    try {
      const data = await axiosInstance.post('/availability/date-override', payload);
      if (data.status === 200) {
        refetch()
        setOverrideDate("")
        setOverrideUnavailable(true)
        setOverrideReason("")
        showToast({
          title: "Override added successfully",
          subTitle: ` Override added successfully ${overrideDate}`,
          variant: "success",
          duration: 2000,
        })
      }

    } catch (error) {
      showToast({
        title: "Failed to add override",
        variant: "error",
        duration: 2000,
      })
    }

  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <DateOverrideForm
        overrideDate={overrideDate}
        setOverrideDate={setOverrideDate}
        overrideUnavailable={overrideUnavailable}
        setOverrideUnavailable={setOverrideUnavailable}
        overrideReason={overrideReason}
        setOverrideReason={setOverrideReason}
        onSubmit={handleOverideSublit}
      />

      <DateOverrideList overrides={overrides || []} />
    </div>
  );
};