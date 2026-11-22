'use client';

import {
    ServiceAnalytics,
    ServiceFilter,
    ServiceHeader,
    ServiceTable
} from "@/components/dashboard/service";
import AddServiceModal from "@/components/dashboard/service/add-service-modal";
import ServiceQuickAction from "@/components/dashboard/service/service-quick-action";
import { useState } from "react";

export default function Page() {
    const [showAddServiceModal, setShowAddServiceModal] = useState(false);
    return (
        <div className="">
            <ServiceHeader openAddServiceModal={() => setShowAddServiceModal(true)} />
            <ServiceAnalytics />
            <ServiceFilter />

            
                <ServiceTable />
            {/* <ServiceQuickAction/> */}

            {showAddServiceModal && (
                <div onClick={() => setShowAddServiceModal(false)} className="fixed top-0 left-0 w-full h-screen z-50 bg-black/10 backdrop-blur-[2px]">
                   <div onClick={(e) => e.stopPropagation()}>
                     <AddServiceModal openAddServiceModal={setShowAddServiceModal} />
                   </div>
                </div>
            )}
        </div>
    );
}