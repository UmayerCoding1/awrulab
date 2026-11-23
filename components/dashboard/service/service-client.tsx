'use client';

import {
    ServiceAnalytics,
    ServiceFilter,
    ServiceHeader,
    ServiceTable
} from "@/components/dashboard/service";
import AddServiceModal from "@/components/dashboard/service/add-service-modal";
import DeleteServiceModal from "@/components/dashboard/service/delete-service-modal";
import ServiceQuickAction from "@/components/dashboard/service/service-quick-action";
import { Service } from "@/components/dashboard/service/type";
import { useState } from "react";

export default function ServiceClient() {
    const [showAddServiceModal, setShowAddServiceModal] = useState(false);
    const [showEditServiceModal, setShowEditServiceModal] = useState(false);
    const [showDeleteServiceModal, setShowDeleteServiceModal] = useState<{ service: Service, action: boolean }>({
        service: {} as Service,
        action: false
    });
    return (
        <div className="">
            <ServiceHeader openAddServiceModal={() => setShowAddServiceModal(true)} />
            <ServiceAnalytics />
            <ServiceFilter />


            <ServiceTable
                openDeleteServiceModal={setShowDeleteServiceModal}
            />
            {/* <ServiceQuickAction/> */}

            {showAddServiceModal && (
                <div onClick={() => setShowAddServiceModal(false)} className="fixed top-0 left-0 w-full h-screen z-50 bg-black/10 backdrop-blur-[2px]">
                    <div onClick={(e) => e.stopPropagation()}>
                        <AddServiceModal openAddServiceModal={setShowAddServiceModal} />
                    </div>
                </div>
            )}

            {/* {showEditServiceModal && (
                <div onClick={() => setShowEditServiceModal(false)} className="fixed top-0 left-0 w-full h-screen z-50 bg-black/10 backdrop-blur-[2px]">
                   <div onClick={(e) => e.stopPropagation()}>
                     <EditServiceModal openEditServiceModal={setShowEditServiceModal} />
                   </div>
                </div>
            )} */}

            {showDeleteServiceModal.action && (
                <div onClick={() => setShowDeleteServiceModal({ service: {} as Service, action: false })} className="fixed top-0 left-0 w-full h-screen z-50 bg-black/10 backdrop-blur-[2px]">
                    <div onClick={(e) => e.stopPropagation()}>
                        <DeleteServiceModal openDeleteServiceModal={setShowDeleteServiceModal} service={showDeleteServiceModal.service} />
                    </div>
                </div>
            )}
        </div>
    );
}