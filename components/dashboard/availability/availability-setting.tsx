'use client';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import useAvailability, { useWeeklySchedule } from "@/hooks/useAvailability";
import { cn } from "@/lib/utils";
import { AvailabilitySettings, DayOfWeek, initialAvailabilitySettings } from "@/moke-data/booking-data";
import { Clock, Globe, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

const durations = [15, 30, 45, 60];


const daysList: { key: DayOfWeek; label: string }[] = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
];


const timezones = [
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


interface WeeklyScheduleProps {
    id: string;
    day: string;
    intervals: Interval[];
    isEnabled: boolean;
    slots: string[]
}

interface Interval {
    date:string;
    startTime: string;
    endTime: string;
    id: string;
    scheduleId: string;
    slotId: string;
}


const AvailabilitySetting = () => {
    const [settings, setSettings] = useState<AvailabilitySettings>(
        initialAvailabilitySettings,
      );
      const {availabilitySettings} = useAvailability();
      const {weeklySchedule, isPending} = useWeeklySchedule();


      

      useEffect(() => {
        try {
         if(availabilitySettings){
            setSettings({...settings, meetingDuration: availabilitySettings.meetingDuration,timezone:availabilitySettings.timezone});
         }
        } catch (error) {
            console.log(error)
        }
      },[availabilitySettings]);


      if(isPending){
        return <div className="flex items-center justify-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neutral-500"></div></div>
      }
console.log(weeklySchedule)
   
  return <>
      
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
                <Clock className="size-3.5 text-neutral-500" />
                Meeting Duration
              </Label>
              <div className="grid grid-cols-4 gap-2">
                {durations.map((duration) => (
                  <button
                    key={duration}
                    type="button"
                    onClick={() =>
                      setSettings({ ...settings, meetingDuration: duration })
                    }
                    className={cn(
                      "py-2 rounded-lg border text-xs font-medium transition-all text-center",
                      settings.meetingDuration === duration
                        ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white shadow-xs"
                        : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800",
                    )}
                  >
                    {duration} mins
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
                <Globe className="size-3.5 text-neutral-500" />
                Default Timezone
              </Label>
              <select
                value={settings.timezone}
                onChange={(e) =>
                  setSettings({ ...settings, timezone: e.target.value })
                }
                className="w-full h-9 px-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium outline-none focus:border-neutral-400 dark:focus:border-neutral-600"
              >
                {timezones.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 divide-y divide-neutral-100 dark:divide-neutral-800 overflow-hidden">
            {weeklySchedule.map((day : WeeklyScheduleProps) =>                 <div
                  key={day.id}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-950/30"
                >
                  <div className="flex items-center gap-3 w-44 shrink-0">
                    <input
                      type="checkbox"
                      id={`day-${day.id}`}
                      checked={day.isEnabled}
                    //   onChange={() => handleToggleDay(key)}
                      className="size-4 rounded border-neutral-300 dark:border-neutral-700 text-neutral-900 focus:ring-neutral-900 dark:focus:ring-white"
                    />
                    <label
                      htmlFor={`day-${day.id}`}
                      className={cn(
                        "text-xs sm:text-sm font-semibold cursor-pointer select-none",
                        day.isEnabled
                          ? "text-neutral-900 dark:text-neutral-100"
                          : "text-neutral-400 dark:text-neutral-600 line-through",
                      )}
                    >
                      {day.day}
                    </label>
                  </div>

                  <div className="flex-1 flex flex-col gap-2.5">
                    {!day.isEnabled ? (
                      <span className="text-xs text-neutral-400 italic py-1">
                        Unavailable
                      </span>
                    ) : (
                      day.intervals.map((interval : Interval) => (
                        <div
                          key={interval.id}
                          className="flex flex-wrap items-center gap-2 text-xs"
                        >
                          <input
                            type="time"
                            value={interval.startTime}
                            // onChange={(e) =>
                            //   handleIntervalTimeChange(
                            //     key,
                            //     interval.id,
                            //     "startTime",
                            //     e.target.value,
                            //   )
                            // }
                            className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
                          />
                          <span className="text-neutral-400 font-medium">
                            –
                          </span>
                          <input
                            type="time"
                            value={interval.endTime}
                            // onChange={(e) =>
                            //   handleIntervalTimeChange(
                            //     key,
                            //     interval.id,
                            //     "endTime",
                            //     e.target.value,
                            //   )
                            // }
                            className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
                          />

                          {day.intervals.length > 1 && (
                            <button
                              type="button"
                            //   onClick={() =>
                            //     handleRemoveInterval(key, interval.id)
                            //   }
                              className="p-1.5 rounded-md text-neutral-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                              title="Delete interval"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  {day.isEnabled && (
                    <div className="shrink-0">
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        // onClick={() => handleAddInterval(key)}
                        className="flex items-center gap-1 text-[11px] text-neutral-600 dark:text-neutral-400 border border-dashed border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
                      >
                        <Plus className="size-3" />
                        <span>Add Interval</span>
                      </Button>
                    </div>
                  )}
                </div>)}
            
            {/* {daysList.map(({ key, label }) => {
              const schedule = settings.schedules[key];
              const isEnabled = schedule?.isEnabled ?? false;
              const intervals = schedule?.intervals ?? [];

              return (
                <div
                  key={key}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-950/30"
                >
                  <div className="flex items-center gap-3 w-44 shrink-0">
                    <input
                      type="checkbox"
                      id={`day-${key}`}
                      checked={isEnabled}
                    //   onChange={() => handleToggleDay(key)}
                      className="size-4 rounded border-neutral-300 dark:border-neutral-700 text-neutral-900 focus:ring-neutral-900 dark:focus:ring-white"
                    />
                    <label
                      htmlFor={`day-${key}`}
                      className={cn(
                        "text-xs sm:text-sm font-semibold cursor-pointer select-none",
                        isEnabled
                          ? "text-neutral-900 dark:text-neutral-100"
                          : "text-neutral-400 dark:text-neutral-600 line-through",
                      )}
                    >
                      {label}
                    </label>
                  </div>

                  <div className="flex-1 flex flex-col gap-2.5">
                    {!isEnabled ? (
                      <span className="text-xs text-neutral-400 italic py-1">
                        Unavailable
                      </span>
                    ) : (
                      intervals.map((interval) => (
                        <div
                          key={interval.id}
                          className="flex flex-wrap items-center gap-2 text-xs"
                        >
                          <input
                            type="time"
                            value={interval.startTime}
                            // onChange={(e) =>
                            //   handleIntervalTimeChange(
                            //     key,
                            //     interval.id,
                            //     "startTime",
                            //     e.target.value,
                            //   )
                            // }
                            className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
                          />
                          <span className="text-neutral-400 font-medium">
                            –
                          </span>
                          <input
                            type="time"
                            value={interval.endTime}
                            // onChange={(e) =>
                            //   handleIntervalTimeChange(
                            //     key,
                            //     interval.id,
                            //     "endTime",
                            //     e.target.value,
                            //   )
                            // }
                            className="h-8 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 text-xs font-mono outline-none"
                          />

                          {intervals.length > 1 && (
                            <button
                              type="button"
                            //   onClick={() =>
                            //     handleRemoveInterval(key, interval.id)
                            //   }
                              className="p-1.5 rounded-md text-neutral-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                              title="Delete interval"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  {isEnabled && (
                    <div className="shrink-0">
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        // onClick={() => handleAddInterval(key)}
                        className="flex items-center gap-1 text-[11px] text-neutral-600 dark:text-neutral-400 border border-dashed border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
                      >
                        <Plus className="size-3" />
                        <span>Add Interval</span>
                      </Button>
                    </div>
                  )}
                </div>
              );
            })} */}
          </div>
        </div>

          
        
  </>
};

export default AvailabilitySetting;