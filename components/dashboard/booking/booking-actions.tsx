
"use client";

import {
    MoreHorizontal,
    Eye,
    CheckCircle2,
    Check,
    XCircle,
} from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

type BookingStatus =
    | "PENDING"
    | "CONFIRMED"
    | "CANCELLED"
    | "COMPLETED";

interface BookingActionsProps {
    status: BookingStatus;
    onView: () => void;
    onConfirm: () => void;
    onComplete: () => void;
    onCancel: () => void;
}

export default function BookingActions({
    status,
    onView,
    onConfirm,
    onComplete,
    onCancel,
}: BookingActionsProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger >
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                >
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Open booking actions</span>
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">

                <DropdownMenuItem onClick={onView}>
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                </DropdownMenuItem>

                {status === "PENDING" && (
                    <>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem onClick={onConfirm}>
                            <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" />
                            Confirm Booking
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onClick={onCancel}
                            className="text-red-600 focus:text-red-600"
                        >
                            <XCircle className="mr-2 h-4 w-4" />
                            Cancel Booking
                        </DropdownMenuItem>
                    </>
                )}

                {status === "CONFIRMED" && (
                    <>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem onClick={onComplete}>
                            <Check className="mr-2 h-4 w-4 text-blue-600" />
                            Mark as Completed
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onClick={onCancel}
                            className="text-red-600 focus:text-red-600"
                        >
                            <XCircle className="mr-2 h-4 w-4" />
                            Cancel Booking
                        </DropdownMenuItem>
                    </>
                )}

            </DropdownMenuContent>
        </DropdownMenu>
    );
}
