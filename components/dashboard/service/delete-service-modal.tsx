import axiosInstance, { ApiResponse } from '@/lib/axios';
import { Service } from './type'
import { AlertTriangle, Trash2, X, Layers, CalendarDays } from 'lucide-react'
import { useToast } from '@/provider/toster-provider';
import useService, { useServiceAnalytics } from '@/hooks/useService';

interface DeleteServiceModalProps {
    openDeleteServiceModal: (value: { service: Service, action: boolean }) => void;
    service: Service;
}

const DeleteServiceModal = ({ openDeleteServiceModal, service }: DeleteServiceModalProps) => {
    const {refetch} = useService();
    const {refetch: refetchAnalytics} = useServiceAnalytics();
    const { showToast } = useToast();


    const handleClose = () => {
        openDeleteServiceModal({ service, action: false });
    };

    const handleDelete = async () => {
        try {
            const response: ApiResponse = await axiosInstance.delete(`/service/${service.id}`);
            if (response.success) {
                showToast({
                    title: "Service deleted successfully",
                    subTitle: "The service has been deleted successfully",
                    variant: "success",
                    duration: 3000,
                });
                refetch();
                refetchAnalytics();
                openDeleteServiceModal({ service: {} as Service, action: false });
            }
        } catch (error) {
            console.log(error);
            showToast({
                title: "Failed to delete service",
                subTitle: "An error occurred while deleting the service",
                variant: "error",
                duration: 3000,
            });
        }
    };

    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-md bg-white rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden">

                <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-10 rounded-xl bg-red-50 text-red-600">
                            <Trash2 size={19} />
                        </div>
                        <div>
                            <h2 className="text-base font-semibold text-neutral-900">
                                Delete Service
                            </h2>
                            <p className="text-xs text-neutral-500 mt-0.5">
                                Permanently remove this service
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleClose}
                        className="size-8 flex items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 transition"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="p-6 space-y-5">

                    <div className="flex gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
                        <AlertTriangle size={19} className="text-red-600 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-medium text-red-800">
                                Are you absolutely sure?
                            </p>
                            <p className="text-xs text-red-700 mt-1 leading-relaxed">
                                This action cannot be undone. This service will be permanently deleted from your services.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border border-neutral-200 p-4 space-y-3">
                        <div>
                            <p className="text-xs text-neutral-400 font-medium mb-1">
                                SERVICE NAME
                            </p>
                            <h3 className="text-sm font-semibold text-neutral-900">
                                {service.name}
                            </h3>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-neutral-500">
                                <Layers size={14} />
                                <span className="text-xs">Category</span>
                            </div>
                            <span className="text-xs font-medium text-neutral-700">
                                {service.category.name}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <span className="text-xs text-neutral-500">
                                Price
                            </span>
                            <span className="text-xs font-medium text-neutral-700">
                                {service.price === 'custom' ? 'Custom Pricing' : service.price}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <span className="text-xs text-neutral-500">
                                Status
                            </span>
                            <span className={`text-xs font-medium px-2 py-1 rounded-md ${service.isActive
                                ? 'bg-green-50 text-green-700'
                                : 'bg-neutral-100 text-neutral-500'
                                }`}>
                                {service.isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-neutral-500">
                                <CalendarDays size={14} />
                                <span className="text-xs">Created</span>
                            </div>
                            <span className="text-xs text-neutral-600">
                                {new Date(service.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-1">
                        <button
                            onClick={handleClose}
                            className="px-5 py-2.5 rounded-lg border border-neutral-200 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={handleDelete}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 active:scale-[0.98] transition"
                        >
                            <Trash2 size={15} />
                            Delete Service
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default DeleteServiceModal
