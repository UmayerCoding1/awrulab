import React from "react";
import { Calendar } from "@/components/ui/calendar";
import { Loader2 } from "lucide-react";

interface CalendarViewProps {
  selectedDate: Date | undefined;
  onSelectDate: (date: Date | undefined) => void;
  currentMonth: Date;
  onMonthChange: (month: Date) => void;
  isDateDisabled: (date: Date) => boolean;
  isLoadingSchedule: boolean;
}

export function CalendarView({
  selectedDate,
  onSelectDate,
  currentMonth,
  onMonthChange,
  isDateDisabled,
  isLoadingSchedule,
}: CalendarViewProps) {
  return (
    <div className="lg:col-span-7 p-6 flex flex-col items-center">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold tracking-wide uppercase text-neutral-500 dark:text-neutral-400">
            Select a Date
          </span>
          {isLoadingSchedule && (
            <span className="flex items-center gap-1.5 text-xs text-neutral-400">
              <Loader2 className="size-3 animate-spin" />
              Updating...
            </span>
          )}
        </div>

        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={onSelectDate}
          month={currentMonth}
          onMonthChange={onMonthChange}
          disabled={isDateDisabled}
          className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-none w-full"
          classNames={{
            root: "w-full",
            months: "w-full",
            month: "w-full",
            month_grid: "w-full border-collapse mt-2",
            weekdays: "flex justify-between w-full mb-1",
            weekday:
              "w-9 text-center text-[0.75rem] font-medium text-neutral-400 dark:text-neutral-500 uppercase",
            week: "flex justify-between w-full mt-1.5",
            day: "relative p-0 text-center text-xs focus-within:relative focus-within:z-20",
          }}
        />

        <div className="mt-4 flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 px-1">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-neutral-900 dark:bg-white" />
            Available Day
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            Unavailable / Passed
          </span>
        </div>
      </div>
    </div>
  );
}
