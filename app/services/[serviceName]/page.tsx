import React from "react";
import { ServiceNotFound } from "@/components/service-not-found";
import { WebDevelopmentDetails } from "@/components/services/web-development-details";
import { AiAgentDetails } from "@/components/services/ai-agent-details";
import { TemplateDetails } from "@/components/services/template-details";
import { AutomationDetails } from "@/components/services/automation-details";

type PageProps = {
  params: Promise<{
    serviceName: string;
  }>;
};

const availableService = [
  "web-development",
  "ai-agent",
  "template",
  "automation",
];

export default async function Page({ params }: PageProps) {
  const { serviceName } = await params;

  if (!serviceName || !availableService.includes(serviceName)) {
    return <ServiceNotFound />;
  }

  if (serviceName === "web-development") {
    return <WebDevelopmentDetails type={serviceName} />;
  }

  if (serviceName === "ai-agent") {
    return <AiAgentDetails type={serviceName} />;
  }

  if (serviceName === "template") {
    return <TemplateDetails type={serviceName} />;
  }

  if (serviceName === "automation") {
    return <AutomationDetails type={serviceName} />;
  }

  return <ServiceNotFound />;
}
