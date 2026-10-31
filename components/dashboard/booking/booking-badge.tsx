
import { CheckCircle2, Clock, XCircle, Check, Video, MessageCircle } from "lucide-react";

type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
type BookingType = "MEETING" | "MESSAGE";

type BookingBadgeProps = {
    value: BookingStatus | BookingType;
    className?: string;
};

const badgeConfig = {
    PENDING: {
        label: "Pending",
        icon: Clock,
        className: "bg-orange-50 text-orange-600 border-orange-200",
    },
    CONFIRMED: {
        label: "Confirmed",
        icon: CheckCircle2,
        className: "bg-green-50 text-green-600 border-green-200",
    },
    CANCELLED: {
        label: "Cancelled",
        icon: XCircle,
        className: "bg-red-50 text-red-600 border-red-200",
    },
    COMPLETED: {
        label: "Completed",
        icon: Check,
        className: "bg-blue-50 text-blue-600 border-blue-200",
    },
    MEETING: {
        label: "Meeting",
        icon: Video,
        className: "bg-blue-50 text-blue-600 border-blue-200",
    },
    MESSAGE: {
        label: "Message",
        icon: MessageCircle,
        className: "bg-purple-50 text-purple-600 border-purple-200",
    },
} satisfies Record<string, {
    label: string;
    icon: React.ElementType;
    className: string;
}>;

export default function BookingBadge({
    value,
    className = "",
}: BookingBadgeProps) {
    const config = badgeConfig[value];
    const Icon = config.icon;

    return (
        <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${config.className} ${className}`}
        >
            <Icon size={13} strokeWidth={2.2} />
            {config.label}
        </span>
    );
}
