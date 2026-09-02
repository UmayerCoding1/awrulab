import { Hero } from "@/components/hero"
import { Project } from "@/components/project";
import { Service } from "@/components/service";
import { Testimonials } from "@/components/Testimonials";
import { TrustedCompany } from "@/components/trusted-company"

export default function Home() {
  return (
    <main className="flex flex-col  md:32 font-body" >
      <div className="flex flex-col gap-24">
        <Hero />
        <TrustedCompany />
        <Service />
      </div>
      <Project />
      <Testimonials />


      <div className="h-screen">

      </div>
    </main>
  );
}
