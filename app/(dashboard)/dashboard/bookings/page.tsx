"use client";

import React, { useState, useMemo } from "react";
import {
  CalendarCheck,
  Search,
  CheckCircle2,
  XCircle,
  User,
  Mail,
  Loader2,
  AlertCircle,
  CalendarDays,
  List,
  MessageSquareText,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { BookingStatus } from "@/moke-data/booking-data";
import { cn } from "@/lib/utils";
import useBooking from "@/hooks/useBooking";
import BookingBadge from "@/components/dashboard/booking/booking-badge";
import BookingActions from "@/components/dashboard/booking/booking-actions";
import BookingHeader from "@/components/dashboard/booking/booking-header";
import { BookingStatistics } from "@/components/dashboard/booking/booking-statistics";
import { BookingFilter } from "@/components/dashboard/booking/booking-filter";
import { BookingTable } from "@/components/dashboard/booking/booking-table";





export default function BookingsManagementPage() {

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | BookingStatus>(
    "ALL",
  );
  const [viewMode, setViewMode] = useState<"table" | "calendar">("table");
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<
    Date | undefined
  >(new Date());

  const { bookings = [], isError, error, isPending } = useBooking();






  if (isPending) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Error: {error?.message}</div>;
  }
  return (
    <div className="flex-1 flex flex-col overflow-y-auto p-4 sm:p-6 w-full mx-auto space-y-6">
      <BookingHeader
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <BookingStatistics />


      </div>

      {isError && (
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="size-4 shrink-0" />
          <span>{(error as any)?.message ?? "Failed to load bookings"}</span>
        </div>
      )}

      {viewMode === "table" ? (
        <div className="space-y-4">
          <BookingFilter
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />

          <BookingTable
            bookings={bookings}
            isPending={isPending}
            error={error}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 w-full mb-3">
              Select Date to View Bookings
            </h3>
            <Calendar
              mode="single"
              selected={selectedCalendarDate}
              onSelect={setSelectedCalendarDate}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-3 shadow-none w-full"
              classNames={{
                root: "w-full",
                months: "w-full",
                month: "w-full",
                month_grid: "w-full border-collapse mt-2",
                weekdays: "flex justify-between w-full mb-1",
                weekday:
                  "w-9 text-center text-[0.75rem] font-medium text-neutral-400 uppercase",
                week: "flex justify-between w-full mt-1.5",
                day: "relative p-0 text-center text-xs focus-within:relative focus-within:z-20",
              }}
            />
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 flex items-center justify-between">
              <span>
                Booked Slots on{" "}
                {selectedCalendarDate?.toLocaleDateString(undefined, {
                  weekday: "short",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <span className="text-xs font-normal text-neutral-500">
                {/* {selectedDateBookings.length} booking(s) */}
              </span>
            </h3>

            {/* {selectedDateBookings.length === 0 ? (
              <div className="p-8 rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
                No bookings scheduled for this date.
              </div>
            ) : (
              <div className="space-y-2">
                {selectedDateBookings.map((b: any) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs text-neutral-900 dark:text-neutral-100 font-mono">
                          {b.startTime} – {b.endTime}
                        </span>
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase",
                            b.status === "CONFIRMED"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                              : "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400",
                          )}
                        >
                          {b.status}
                        </span>
                      </div>

                      <div className="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-3">
                        <span className="flex items-center gap-1 font-medium text-neutral-800 dark:text-neutral-200">
                          <User className="size-3 text-neutral-400" />
                          {b.clientName}
                        </span>
                        <span className="flex items-center gap-1 text-neutral-500">
                          <Mail className="size-3 text-neutral-400" />
                          {b.clientEmail}
                        </span>
                      </div>

                      {b.notes && (
                        <p className="text-[11px] text-neutral-500 italic mt-1">
                          "{b.notes}"
                        </p>
                      )}
                    </div>

                    <div>
                      {b.status === "CONFIRMED" ? (
                        <Button
                          variant="destructive"
                          size="xs"
                          // disabled={updatingId === b.id}
                          // onClick={() => handleUpdateStatus(b.id, "CANCELLED")}
                          className="h-7 text-[11px]"
                        >
                          Cancel
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="xs"
                          // disabled={updatingId === b.id}
                          // onClick={() => handleUpdateStatus(b.id, "CONFIRMED")}
                          className="h-7 text-[11px]"
                        >
                          Reconfirm
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )} */}
          </div>
        </div>
      )}
    </div>
  );
}
