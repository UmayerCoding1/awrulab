"use client";

import { cn } from "@/lib/utils";
import { DateOverrideType } from "@/moke-data/booking-data";
import { Loader, Trash2 } from "lucide-react";
import axiosInstance, { ApiResponse } from "@/lib/axios";
import { useToast } from "@/provider/toster-provider";
import { useWeeklySchedule } from "@/hooks/useAvailability";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PrimaryButton } from "@/components/primary-button";
import { Button } from "@/components/ui/button";
import { playSound } from "@/lib/sound";

interface DateOverrideListProps {
  overrides: DateOverrideType[];
}

export function DateOverrideList({
  overrides,
}: DateOverrideListProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();
  const { refetch } = useWeeklySchedule();


  const handleDeleteOverride = async (id: string) => {
    try {
      setIsLoading(true);
      const data: ApiResponse = await axiosInstance.delete(`/availability/date-override/${id}`);

      if (data.success) {
        
        showToast({
          title: "Delete Date Override",
          subTitle: `Override deleted successfully`,
          variant: "success",
          duration: 2000,
        });
        refetch();
        setIsLoading(false)
        playSound("close");
      }

    } catch (error: any) {
      setIsLoading(false)
      showToast({
        title: "Failed to delete override",
        subTitle: `Failed to delete override ${error.message}`,
        variant: "error",
        duration: 2000,
      })
    }
  }

  return (
    <div className="lg:col-span-7 space-y-3">
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        Active Overrides ({overrides?.length || 0})
      </h3>

      {!overrides || overrides.length === 0 ? (
        <div className="p-8 rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
          No date overrides configured. All dates follow the weekly schedule.
        </div>
      ) : (
        <div className="space-y-2">
          {overrides.map((override: DateOverrideType) => (
            <div
              key={override.id}
              className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                    {override.date}
                  </span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider",
                      override.isUnavailable
                        ? "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                    )}
                  >
                    {override.isUnavailable ? "Unavailable" : "Custom Hours"}
                  </span>
                </div>

                <p className="text-xs text-neutral-500">
                  {override.reason ||
                    (override.isUnavailable
                      ? "Day off"
                      : "Special working hours")}
                </p>
              </div>


              <Dialog>
                <DialogTrigger >
                  <button
                    type="button"
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    title="Remove override"
                  >
                    <Trash2 className="size-4" />
                  </button>

                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Remove Override</DialogTitle>
                    <DialogDescription>
                      Are you sure you want to remove this override?
                    </DialogDescription>
                  </DialogHeader>


                  <DialogFooter>
                    <DialogClose render={<Button variant="outline">Cancel</Button>} />
                    <PrimaryButton onClick={() => handleDeleteOverride(override.id)} className="h-10 min-h-10  rounded-md" childBtnStyleClass="rounded-md ">
                      {isLoading ? (

                        <div className="flex flex-row items-center gap-2">
                          <Loader className="size-4 animate-spin" />
                          <span>Removing...</span>
                        </div>

                      ) : (

                        <div className="flex flex-row items-center gap-2">
                          <Trash2 className="size-4" />
                          <span>Remove Override</span>
                        </div>
                      )}
                    </PrimaryButton>
                  </DialogFooter>

                </DialogContent>


              </Dialog>

            </div>
          ))}
        </div>
      )
      }


    </div >
  );
}
