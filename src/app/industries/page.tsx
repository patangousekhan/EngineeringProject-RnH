import { PageHero } from "@/components/page-hero";
import { Industries } from "@/components/sections/industries";
import { CtaBand } from "@/components/sections/cta-band";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries – Steel, Power, Oil & Gas, Mining",
  description:
    "RnH Engineering & Projects serves steel, power and renewables, oil and gas, mining, oxygen plants, cement, manufacturing and commercial establishments.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero page="industries" />
      <Industries index="01" />
      <CtaBand />
    </>
  );
}
