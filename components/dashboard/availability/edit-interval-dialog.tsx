"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import axiosInstance, { ApiResponse } from "@/lib/axios";
import { playSound } from "@/lib/sound";

export interface Interval {
  date: string;
  startTime: string;
  endTime: string;
  weeklyScheduleId: string;
}

export interface EditIntervalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  interval: Interval | null;
  refetch: () => void;
}

export function EditIntervalDialog({
  open,
  onOpenChange,
  interval,
  refetch
}: EditIntervalDialogProps) {
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (open && interval) {
      setStartTime(interval.startTime || "");
      setEndTime(interval.endTime || "");
      setError("");
    } else if (!open) {
      setError("");
    }
  }, [open, interval]);

  const handleStartTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStartTime(e.target.value);
    if (error) {
      setError("");
    }
  };

  const handleEndTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEndTime(e.target.value);
    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();

      if (!startTime || !endTime) {
        setError("Start time and end time are required.");
        return;
      }

      if (startTime >= endTime) {
        setError("End time must be later than start time.");
        return;
      }
      const intervalData: Interval = {
        date: new Date().toLocaleDateString("en-CA", {
          timeZone: "Asia/Dhaka",
        }),
        startTime,
        endTime,
        weeklyScheduleId: interval?.weeklyScheduleId!
      }


      // api call
      const data: ApiResponse = await axiosInstance.post('/availability/schedule-interval', intervalData);

      if (data.success) {
        console.log(data.data)
        setError("");
        onOpenChange(false);
        playSound("success");
        refetch();
      }
    } catch (error: any) {
      setError(error.response.data.message || "Failed to update interval");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Interval</DialogTitle>
          <DialogDescription>
            Update the start and end times for this availability window.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="interval-start-time">Start Time</Label>
              <Input
                id="interval-start-time"
                type="time"
                value={startTime}
                onChange={handleStartTimeChange}
                required
                className="w-full font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interval-end-time">End Time</Label>
              <Input
                id="interval-end-time"
                type="time"
                value={endTime}
                onChange={handleEndTimeChange}
                required
                className="w-full font-mono text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-destructive">
              {error}
            </p>
          )}

          <DialogFooter className="gap-2 pt-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
