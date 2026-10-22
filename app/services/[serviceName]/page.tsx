import { ServiceNotFound } from "@/components/service-not-found";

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

  return (
    <div>
      <h1>{serviceName}</h1>
    </div>
  );
}
