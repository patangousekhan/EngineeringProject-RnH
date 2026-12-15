import { Hero } from "@/components/sections/hero";
import { WhyBento } from "@/components/home/why-bento";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { IndustriesTeaser } from "@/components/home/industries-teaser";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyBento />
      <ServicesShowcase />
      <IndustriesTeaser />
      <CtaBand />
    </>
  );
}
