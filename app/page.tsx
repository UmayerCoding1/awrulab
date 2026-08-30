import { Hero } from "@/components/hero"
import { Service } from "@/components/service";
import { TrustedCompany } from "@/components/trusted-company"

export default function Home() {
  return (
    <main className="flex flex-col gap-24 md:32 font-body" >
      <Hero />
      <TrustedCompany />
      <Service />


      <div className="h-screen">

      </div>
    </main>
  );
}
