import ServiceClient from "@/components/dashboard/service/service-client";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Services | Awrulab",
  description: "Manage all services from your Awrulab dashboard.",
};

export default function Page() {
    return (
        <ServiceClient />
    );
}