import React from "react";
import { AlertCircle, CheckCircle2, FileText, Loader2, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GeneratedSlot } from "@/moke-data/booking-data";

interface BookingFormViewProps {
  selectedDate: Date | undefined;
  selectedSlot: GeneratedSlot | null;
  clientName: string;
  setClientName: (name: string) => void;
  clientEmail: string;
  setClientEmail: (email: string) => void;
  clientNotes: string;
  setClientNotes: (notes: string) => void;
  isSubmitting: boolean;
  errorMessage: string | null;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
  timezone?: string;
}

export function BookingFormView({
  selectedDate,
  selectedSlot,
  clientName,
  setClientName,
  clientEmail,
  setClientEmail,
  clientNotes,
  setClientNotes,
  isSubmitting,
  errorMessage,
  onSubmit,
  onBack,
  timezone = "Asia/Dhaka",
}: BookingFormViewProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col h-full justify-between animate-in fade-in duration-200"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              Enter Your Details
            </h4>
            <p className="text-xs text-neutral-500">
              {selectedDate?.toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}{" "}
              at {selectedSlot?.startTime} – {selectedSlot?.endTime} ({timezone})
            </p>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 underline underline-offset-2 cursor-pointer"
          >
            Change slot
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="size-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="clientName" className="text-xs font-medium">
              Your Name *
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 size-4 text-neutral-400" />
              <Input
                id="clientName"
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                className="pl-9 h-9 text-xs bg-neutral-50/50 dark:bg-neutral-950/50"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="clientEmail" className="text-xs font-medium">
              Your Email *
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 size-4 text-neutral-400" />
              <Input
                id="clientEmail"
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="alex@company.com"
                className="pl-9 h-9 text-xs bg-neutral-50/50 dark:bg-neutral-950/50"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="clientNotes" className="text-xs font-medium">
              Project Topic / Notes (Optional)
            </Label>
            <div className="relative">
              <FileText className="absolute left-3 top-2.5 size-4 text-neutral-400" />
              <Input
                id="clientNotes"
                type="text"
                value={clientNotes}
                onChange={(e) => setClientNotes(e.target.value)}
                placeholder="Web development, AI agents, etc."
                className="pl-9 h-9 text-xs bg-neutral-50/50 dark:bg-neutral-950/50"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1 h-10 text-xs"
          disabled={isSubmitting}
        >
          Back
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="flex-[2] h-10 text-xs font-medium flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Confirming...</span>
            </>
          ) : (
            <>
              <span>Confirm Booking</span>
              <CheckCircle2 className="size-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
