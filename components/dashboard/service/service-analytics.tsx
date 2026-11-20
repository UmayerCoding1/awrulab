'use client';

import { useServiceAnalytics } from "@/hooks/useService";
import { Eye, FileText, Folder, Layers } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ServiceAnalysisData {
    totalService: number;
    totalCategory: number;
    totalViews: number;
    activeServices: number;
}

interface AnalyticsData {
    title: string;
    value: number;
    Icon: React.ReactNode;
    sheader: React.ReactNode;
}

const ServiceAnalytics = () => {
    const { ServiceAnalysisData } = useServiceAnalytics();
    console.log(ServiceAnalysisData);

    const analyticsData: AnalyticsData[] = [
        {
            title: "Total Services",
            value: ServiceAnalysisData?.totalService,
            Icon: <div >
                <Image
                    src={'/assets/icons/layer.png'}
                    alt="Service"
                    width={40}
                    height={40}
                    className="rounded-2xl"
                />
            </div>,
            sheader: <>
                <div className="absolute w-60 h-10 bg-linear-to-r from-transparent z-10 via-blue-200 to-transparent rounded-full -bottom-4 -right-5"></div>
                <div className="absolute w-40 h-30 rotate-45 bg-linear-to-r z-20 from-transparent via-blue-200 to-transparent rounded-full -bottom-18 -right-10"></div>
            </>
        },
        {
            title: "Active Services",
            value: ServiceAnalysisData?.activeServices,
            Icon: <div >
                <Image
                    src={'/assets/icons/check.jpg'}
                    alt="Service"
                    width={40}
                    height={40}
                    className="rounded-2xl"
                />
            </div>,
            sheader: <>
                <div className="absolute w-60 h-10 bg-linear-to-r from-transparent z-10 via-green-200 to-transparent rounded-full -bottom-4 -right-5"></div>
                <div className="absolute w-40 h-30 rotate-45 bg-linear-to-r z-20 from-transparent via-green-200 to-transparent rounded-full -bottom-18 -right-10"></div>
            </>
        },
        {
            title: "Total Categories",
            value: ServiceAnalysisData?.totalCategory,
            Icon: <div >
                <Image
                    src={'/assets/icons/folder.png'}
                    alt="Service"
                    width={50}
                    height={50}
                    className="rounded-2xl"
                />
            </div>,
            sheader: <>
                <div className="absolute w-60 h-10 bg-linear-to-r from-transparent z-10 via-violet-200 to-transparent rounded-full -bottom-4 -right-5"></div>
                <div className="absolute w-40 h-30 rotate-45 bg-linear-to-r z-20 from-transparent via-violet-200 to-transparent rounded-full -bottom-18 -right-10"></div>
            </>
        },

        {
            title: "Total Views",
            value: ServiceAnalysisData?.totalViews,
            Icon: <div >
                <Image
                    src={'/assets/icons/total-view.jpg'}
                    alt="Service"
                    width={40}
                    height={40}
                    className="rounded-2xl"
                />
            </div>,
            sheader: <>
                <div className="absolute w-60 h-10 bg-linear-to-r from-transparent z-10 via-green-200 to-transparent rounded-full -bottom-4 -right-5"></div>
                <div className="absolute w-40 h-30 rotate-45 bg-linear-to-r z-20 from-transparent via-green-200 to-transparent rounded-full -bottom-18 -right-10"></div>
            </>
        },
    ]

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-3 py-2 ">
            {analyticsData.map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow flex  gap-4 h-28 relative overflow-hidden">
                    {item.Icon}
                    <div className="space-y-2">
                        <p className="text-sm text-neutral-500 font-semibold">{item.title}</p>
                        <h2 className="text-2xl font-bold">{item.value}</h2>
                    </div>
                    {item.sheader}

                </div>
            ))}
        </div>
    )
}

export default ServiceAnalytics