import { Hero } from "@/components/sections/hero";
import { WhyBento } from "@/components/home/why-bento";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { Comparison } from "@/components/home/comparison";
import { IndustriesTeaser } from "@/components/home/industries-teaser";
import { DeliveryStrip } from "@/components/home/delivery-strip";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyBento />
      <ServicesShowcase />
      <Comparison />
      <IndustriesTeaser />
      <DeliveryStrip />
      <CtaBand />
    </>
  );
}
