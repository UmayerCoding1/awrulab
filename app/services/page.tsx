import { AiAgentServiceCard } from "@/components/card/ai-agent-service-card";
import { AutomationServiceCard } from "@/components/card/automation-service-card";
import { TemplateServiceCard } from "@/components/card/Template-service-card";
import { WebDevelopmentServicecard } from "@/components/card/web-development-service-card";

export default function page() {
  return (
    <div className=" space-y-2 px-10 py-10">
      <section
        id="about"
        className="max-w-7xl mx-auto py-4 space-y-20 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-4 row-span-2 h-[600px] bg-[#F3F4F6] dark:bg-neutral-900 rounded-2xl border  relative">
            <WebDevelopmentServicecard />
          </div>

          <div className="lg:col-span-4 min-h-[340px] bg-neutral-100 dark:bg-neutral-900 relative  border rounded-2xl  ">
            <AiAgentServiceCard />
          </div>
          <div className="lg:col-span-4 min-h-[340px] bg-neutral-100 dark:bg-neutral-900 border relative rounded-2xl ">
            <TemplateServiceCard />
          </div>

          <div className="  lg:col-span-8  min-h-[250px] h-[250px] bg-neutral-100 dark:bg-neutral-900 relative border rounded-2xl ">
            <AutomationServiceCard />
          </div>
        </div>
      </section>
      {/* 
                  <PrimaryButton className=''>
                      Start a Project <ArrowRight size={13} />
                  </PrimaryButton> */}
    </div>
  );
}
