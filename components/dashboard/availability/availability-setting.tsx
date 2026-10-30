'use client';

import { Activity, useEffect, useState } from "react";
import axios from "axios";
import axiosInstance, { ApiResponse } from "@/lib/axios";
import { useToast } from "@/provider/toster-provider";
import useAvailability, { useWeeklySchedule } from "@/hooks/useAvailability";
import { AvailabilitySettings } from "@/moke-data/booking-data";
import { EditIntervalDialog } from "./edit-interval-dialog";
import { GeneralSettings } from "./general-settings";
import { WeeklyScheduleDayRow } from "./weekly-schedule-day-row";
import { Interval, WeeklyScheduleProps } from "./types";
import { X } from "lucide-react";

export type { Interval, WeeklyScheduleProps };

const AvailabilitySetting = () => {
  const [settings, setSettings] = useState<AvailabilitySettings | null>(null);
  const [openAddIntervalModal, setOpenAddIntervalModal] = useState<boolean>(false);
  const [selectedIntervalDayId, setSelectedIntervalDayId] = useState<string>("");
  const { availabilitySettings } = useAvailability();
  const { weeklySchedule, isPending, refetch } = useWeeklySchedule();
  const [days, setDays] = useState<WeeklyScheduleProps[]>([]);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      if (availabilitySettings && typeof availabilitySettings === "object") {
        setSettings(availabilitySettings);
      }
    } catch (error) {
      console.log(error);
    }
  }, [availabilitySettings]);

  useEffect(() => {
    if (weeklySchedule) {
      setDays(weeklySchedule);
    }
  }, [weeklySchedule]);

  const handleToggleDay = async (dayId: string, isEnabled: boolean) => {
    try {
      const { data } = await axiosInstance.patch(`/availability/weekly-schedule/${dayId}`, {
        isEnabled: !isEnabled,
      });
      if (data.id) {
        showToast({
          title: "Success",
          subTitle: `${data?.day} is ${data?.isEnabled ? "enabled" : "disabled"} successfully`,
          variant: "success",
          duration: 2000,
        });
        setDays((prevDays) =>
          prevDays.map((day) =>
            day.id === dayId ? { ...day, isEnabled: !day.isEnabled } : day
          )
        );
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error);
        showToast({
          title: "Error",
          subTitle: "Something went wrong",
          variant: "error",
          duration: 1500,
        });
      }
    }
  };

  const handleOpenAddInterval = (dayId: string) => {
    setSelectedIntervalDayId(dayId);
    setOpenAddIntervalModal(true);
  };

  const handleRemoveInterval = async (dayId: string, intervalId: string) => {
    try {
      const data: ApiResponse = await axiosInstance.delete(`/availability/schedule-interval/${intervalId}`, { data: { dayId } });
      if (data.success) {
        showToast({
          title: "Success",
          subTitle: "Interval removed successfully",
          variant: "success",
          duration: 2000,
        });
        setDays((prevDays) =>
          prevDays.map((day) =>
            day.id === dayId
              ? {
                ...day,
                intervals: day.intervals.filter((interval) => interval.id !== intervalId),
              }
              : day
          )
        );
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error);
        showToast({
          title: "Error",
          subTitle: "Failed to remove interval",
          variant: "error",
          duration: 1500,
        });
      }
    }
  };

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neutral-500" />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <GeneralSettings settings={settings} />

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 divide-y divide-neutral-100 dark:divide-neutral-800 overflow-hidden">
          {days?.length > 0 &&
            days.map((day: WeeklyScheduleProps) => (
              <WeeklyScheduleDayRow
                key={day.id}
                day={day}
                onToggleDay={handleToggleDay}
                onOpenAddInterval={handleOpenAddInterval}
                onRemoveInterval={handleRemoveInterval}
              />
            ))}
        </div>
      </div>

      <Activity mode={openAddIntervalModal ? "visible" : "hidden"}>
        <div className="fixed top-0 left-0 w-full h-screen bg-black/10 backdrop-blur-[3px] z-50 flex items-center justify-center">
          <EditIntervalDialog
            open={openAddIntervalModal}
            onOpenChange={setOpenAddIntervalModal}
            interval={{
              date: "",
              startTime: "",
              endTime: "",
              weeklyScheduleId: selectedIntervalDayId,
            }}
            refetch={refetch}
          />
          <X
            className="cursor-pointer"
            onClick={() => {
              setOpenAddIntervalModal(false);
            }}
          />
        </div>
      </Activity>
    </>
  );
};

export default AvailabilitySetting;