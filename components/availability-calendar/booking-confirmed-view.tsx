import React from "react";
import { Button } from "@/components/ui/button";
import { Booking } from "@/moke-data/booking-data";
import { Calendar as CalendarIcon, CheckCircle2, RotateCcw } from "lucide-react";

interface BookingConfirmedViewProps {
  confirmedBooking: Booking;
  onReset: () => void;
}

export function BookingConfirmedView({
  confirmedBooking,
  onReset,
}: BookingConfirmedViewProps) {
  return (
    <div className="p-8 flex flex-col items-center justify-center text-center space-y-5 animate-in fade-in duration-300">
      <div className="h-16 w-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="size-9" />
      </div>

      <div className="space-y-1.5 max-w-md">
        <h4 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
          Meeting Confirmed!
        </h4>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          A calendar invitation has been reserved for you. We look forward to talking with you.
        </p>
      </div>

      <div className="w-full max-w-md rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-950/50 p-4 text-left space-y-2.5 text-xs text-neutral-700 dark:text-neutral-300">
        <div className="flex items-center gap-2 font-medium text-sm text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <CalendarIcon className="size-4 text-neutral-500" />
          <span>
            {new Date(confirmedBooking.date).toLocaleDateString(undefined, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-neutral-500">Time:</span>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
            {confirmedBooking.startTime} - {confirmedBooking.endTime}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-neutral-500">Timezone:</span>
          <span>{confirmedBooking.timezone}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-neutral-500">Client:</span>
          <span className="font-medium text-neutral-900 dark:text-neutral-100">
            {confirmedBooking.clientName} ({confirmedBooking.clientEmail})
          </span>
        </div>
      </div>

      <Button
        onClick={onReset}
        variant="outline"
        className="flex items-center gap-2 mt-2"
      >
        <RotateCcw className="size-4" />
        Book Another Time
      </Button>
    </div>
  );
}
