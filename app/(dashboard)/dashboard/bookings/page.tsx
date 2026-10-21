"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  CalendarCheck,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Mail,
  Calendar as CalendarIcon,
  Loader2,
  AlertCircle,
  CalendarDays,
  List,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Booking, BookingStatus } from "@/moke-data/booking-data";
import { cn } from "@/lib/utils";

export default function BookingsManagementPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | BookingStatus>(
    "ALL",
  );
  const [viewMode, setViewMode] = useState<"table" | "calendar">("table");
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<
    Date | undefined
  >(new Date());
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/bookings");
      if (!res.ok) throw new Error("Failed to load bookings");
      const data = await res.json();
      setBookings(data.bookings || []);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: BookingStatus) => {
    try {
      setActionLoadingId(id);
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Failed to update booking status");

      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b)),
      );
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to update status");
    } finally {
      setActionLoadingId(null);
    }
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesSearch =
        b.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.date.includes(searchTerm);

      const matchesStatus =
        statusFilter === "ALL" ? true : b.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const total = bookings.length;
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
    const cancelled = bookings.filter((b) => b.status === "CANCELLED").length;
    return { total, confirmed, cancelled };
  }, [bookings]);

  const selectedDateBookings = useMemo(() => {
    if (!selectedCalendarDate) return [];
    const y = selectedCalendarDate.getFullYear();
    const m = String(selectedCalendarDate.getMonth() + 1).padStart(2, "0");
    const d = String(selectedCalendarDate.getDate()).padStart(2, "0");
    const dStr = `${y}-${m}-${d}`;
    return bookings.filter((b) => b.date === dStr);
  }, [bookings, selectedCalendarDate]);

  const bookedDatesSet = useMemo(() => {
    return new Set(
      bookings.filter((b) => b.status === "CONFIRMED").map((b) => b.date),
    );
  }, [bookings]);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 flex items-center gap-2.5">
            <CalendarCheck className="size-6" />
            Bookings Management
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            View upcoming client meetings, inspect booked slots, and confirm or
            cancel reservations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-0.5 bg-neutral-100 dark:bg-neutral-900">
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                viewMode === "table"
                  ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs"
                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200",
              )}
            >
              <List className="size-3.5" />
              <span>List</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("calendar")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                viewMode === "calendar"
                  ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs"
                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200",
              )}
            >
              <CalendarDays className="size-3.5" />
              <span>Calendar</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Total Bookings
            </p>
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mt-1">
              {stats.total}
            </h3>
          </div>
          <div className="size-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
            <CalendarCheck className="size-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Confirmed Slots
            </p>
            <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {stats.confirmed}
            </h3>
          </div>
          <div className="size-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="size-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-neutral-500">Cancelled</p>
            <h3 className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">
              {stats.cancelled}
            </h3>
          </div>
          <div className="size-10 rounded-lg bg-red-50 dark:bg-red-950/40 flex items-center justify-center text-red-600 dark:text-red-400">
            <XCircle className="size-5" />
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="size-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {viewMode === "table" ? (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-2.5 size-4 text-neutral-400" />
              <Input
                type="text"
                placeholder="Search by client name, email, or date..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 h-9 text-xs bg-white dark:bg-neutral-900"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {(["ALL", "CONFIRMED", "CANCELLED"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                    statusFilter === status
                      ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white"
                      : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800",
                  )}
                >
                  {status === "ALL"
                    ? "All Bookings"
                    : status.charAt(0) + status.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-xs">
            {isLoading ? (
              <div className="p-12 flex flex-col items-center justify-center text-neutral-500">
                <Loader2 className="size-6 animate-spin" />
                <p className="mt-2 text-xs">Loading bookings...</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="p-12 text-center text-xs text-neutral-500">
                No bookings match your current filters.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-neutral-50 dark:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 font-semibold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Client</th>
                      <th className="py-3 px-4">Date & Time</th>
                      <th className="py-3 px-4">Timezone</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Notes</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-neutral-700 dark:text-neutral-300">
                    {filteredBookings.map((booking) => (
                      <tr
                        key={booking.id}
                        className="hover:bg-neutral-50/50 dark:hover:bg-neutral-950/30 transition-colors"
                      >
                        <td className="py-3 px-4">
                          <div className="flex flex-col">
                            <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                              {booking.clientName}
                            </span>
                            <span className="text-[11px] text-neutral-500">
                              {booking.clientEmail}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="font-medium text-neutral-900 dark:text-neutral-100">
                              {booking.date}
                            </span>
                            <span className="text-[11px] text-neutral-500 font-mono">
                              {booking.startTime} – {booking.endTime}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-4 whitespace-nowrap text-neutral-500">
                          {booking.timezone}
                        </td>

                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider",
                              booking.status === "CONFIRMED"
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                                : "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700",
                            )}
                          >
                            <span
                              className={cn(
                                "size-1.5 rounded-full",
                                booking.status === "CONFIRMED"
                                  ? "bg-emerald-500"
                                  : "bg-neutral-400",
                              )}
                            />
                            {booking.status}
                          </span>
                        </td>

                        <td className="py-3 px-4 max-w-xs truncate text-neutral-500 text-[11px]">
                          {booking.notes || "—"}
                        </td>

                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            {booking.status === "CONFIRMED" ? (
                              <Button
                                variant="destructive"
                                size="xs"
                                disabled={actionLoadingId === booking.id}
                                onClick={() =>
                                  handleUpdateStatus(booking.id, "CANCELLED")
                                }
                                className="h-7 text-[11px]"
                              >
                                {actionLoadingId === booking.id ? (
                                  <Loader2 className="size-3 animate-spin" />
                                ) : (
                                  "Cancel"
                                )}
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="xs"
                                disabled={actionLoadingId === booking.id}
                                onClick={() =>
                                  handleUpdateStatus(booking.id, "CONFIRMED")
                                }
                                className="h-7 text-[11px]"
                              >
                                {actionLoadingId === booking.id ? (
                                  <Loader2 className="size-3 animate-spin" />
                                ) : (
                                  "Reconfirm"
                                )}
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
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
                {selectedDateBookings.length} booking(s)
              </span>
            </h3>

            {selectedDateBookings.length === 0 ? (
              <div className="p-8 rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
                No bookings scheduled for this date.
              </div>
            ) : (
              <div className="space-y-2">
                {selectedDateBookings.map((b) => (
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
                          disabled={actionLoadingId === b.id}
                          onClick={() => handleUpdateStatus(b.id, "CANCELLED")}
                          className="h-7 text-[11px]"
                        >
                          Cancel
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="xs"
                          disabled={actionLoadingId === b.id}
                          onClick={() => handleUpdateStatus(b.id, "CONFIRMED")}
                          className="h-7 text-[11px]"
                        >
                          Reconfirm
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
