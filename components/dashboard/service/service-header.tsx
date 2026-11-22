import { PrimaryButton } from "@/components/primary-button"
import { Plus } from "lucide-react"
import React from "react"

interface ServiceHeaderProps {
    openAddServiceModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ServiceHeader = ({ openAddServiceModal }: ServiceHeaderProps) => {
  return (
    <div className="flex items-center justify-between border-b border-neutral-200  px-3 py-2">
        <div>
            <h2 className="text-2xl font-semibold">Service Management</h2>
            <p className="text-neutral-600 text-sm font-medium">
                Manage your services and their configurations
            </p>
        </div>

        <PrimaryButton className="h-10 min-h-10 rounded-md text-sm" childBtnStyleClass="rounded-md" onClick={() => openAddServiceModal(true)}>
            <Plus className="size-5"/>
             Add Service
        </PrimaryButton>
    </div>
  )
}
