import { Hero } from "@/components/sections/hero";
import { WhyBento } from "@/components/home/why-bento";
import { AreasOfWork } from "@/components/home/areas-of-work";
import { IndustriesTeaser } from "@/components/home/industries-teaser";
import { Process } from "@/components/sections/process";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyBento />
      <AreasOfWork />
      <IndustriesTeaser />
      <Process index="04" />
      <CtaBand />
    </>
  );
}
