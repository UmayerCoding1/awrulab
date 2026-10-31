import React from "react";
import { AlertCircle, Clock, Calendar as CalendarIcon, ChevronRight, Loader2, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { GeneratedSlot } from "@/moke-data/booking-data";
import { PrimaryButton } from "../primary-button";

interface TimeSlotsViewProps {
  selectedDate: Date | undefined;
  timeSlots: GeneratedSlot[];
  selectedSlot: GeneratedSlot | null;
  onSelectSlot: (slot: GeneratedSlot) => void;
  isLoadingSchedule: boolean;
  errorMessage: string | null;
  onContinue: () => void;
  timezone?: string;
}

export function TimeSlotsView({
  selectedDate,
  timeSlots,
  selectedSlot,
  onSelectSlot,
  isLoadingSchedule,
  errorMessage,
  onContinue,
  timezone = "Asia/Dhaka",
}: TimeSlotsViewProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            {selectedDate
              ? selectedDate.toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })
              : "Select a Date First"}
          </h4>
          <p className="text-xs text-neutral-500">
            {selectedDate
              ? "Pick an available start time"
              : "Available slots will appear here"}
          </p>
        </div>
        {selectedDate && (
          <span className="flex items-center gap-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800/80 px-2 py-0.5 rounded-md">
            <Globe className="size-3" />
            <span>{timezone}</span>
          </span>
        )}
      </div>

      {errorMessage && (
        <div className="mb-3 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="size-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {!selectedDate ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-neutral-400 dark:text-neutral-600 space-y-2">
          <CalendarIcon className="size-8 stroke-[1.5]" />
          <p className="text-xs font-medium">
            Select an available date on the calendar to see available time slots.
          </p>
        </div>
      ) : isLoadingSchedule ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-neutral-400 space-y-2">
          <Loader2 className="size-6 animate-spin text-neutral-600 dark:text-neutral-400" />
          <p className="text-xs">Loading available slots...</p>
        </div>
      ) : timeSlots.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-neutral-500 space-y-2">
          <Clock className="size-8 stroke-[1.5] text-neutral-400" />
          <p className="text-xs font-medium">
            No available slots remaining for this date.
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto max-h-[290px] pr-1 space-y-2 scrollbar-hide">
          {timeSlots.map((slot) => {
            const isSelected =
              selectedSlot?.startTime === slot.startTime &&
              selectedSlot?.endTime === slot.endTime;

            return (
              <button
                key={`${slot.startTime}-${slot.endTime}`}
                type="button"
                disabled={!slot.available}
                onClick={() => onSelectSlot(slot)}
                className={cn(
                  "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all text-left",
                  isSelected
                    ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white shadow-xs"
                    : slot.available
                      ? "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 cursor-pointer"
                      : "bg-neutral-50/70 dark:bg-neutral-900/40 border-neutral-100 dark:border-neutral-800 text-neutral-400 dark:text-neutral-600 cursor-not-allowed line-through"
                )}
              >
                <span className="flex items-center gap-2">
                  <Clock className="size-3.5 opacity-70" />
                  <span>
                    {slot.startTime} – {slot.endTime}
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-normal transition-colors",
                      isSelected
                        ? "text-neutral-300 dark:text-neutral-600"
                        : "text-neutral-400 dark:text-neutral-500"
                    )}
                  >
                    ({timezone})
                  </span>
                </span>

                <span className="text-[11px] font-normal opacity-80">
                  {slot.available ? "Available" : "Booked"}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 mt-auto">
        <PrimaryButton
          disabled={!selectedSlot}
          onClick={onContinue}
          className="w-full flex items-center justify-center gap-2 h-10 font-medium"
        >
          <span>Continue to Details</span>
          <ChevronRight className="size-4" />
        </PrimaryButton>
      </div>
    </div>
  );
}
