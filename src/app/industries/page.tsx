import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Industries } from "@/components/sections/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Steel, power and renewables, oil and gas, mining, oxygen plants, cement, manufacturing and commercial establishments.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero page="industries" />
      <Industries index="01" />
    </>
  );
}
