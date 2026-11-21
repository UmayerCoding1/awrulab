'use client';

import {
    ServiceAnalytics,
    ServiceFilter,
    ServiceHeader,
    ServiceTable
} from "@/components/dashboard/service";

export default function Page() {
    return (
        <div className="h-full min-h-0 flex flex-col gap-2 overflow-hidden">
            <ServiceHeader />
            <ServiceAnalytics />
            <ServiceFilter />

            <div className="flex-1 min-h-0">
                <ServiceTable />
            </div>
        </div>
    );
}