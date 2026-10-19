import { Benifits } from "@/components/benifits";
import { Comparison } from "@/components/comparison";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Project } from "@/components/project";
import { Service } from "@/components/service";
import { Testimonials } from "@/components/Testimonials";
import { TrustedCompany } from "@/components/trusted-company";
import { WhatsInside } from "@/components/whats-inside";

export default function Home() {
  return (
    <main className="flex flex-col md:32 font-body gap-10">
      <div className="flex flex-col gap-24">
        <Hero />
        <TrustedCompany />
        <Service />
      </div>
      <Project />
      <Testimonials />
      <WhatsInside />
      <Benifits />
      <Comparison />
      <Faq />
      <Contact />
      <div className="h-screen"> </div>
    </main>
  );
}
