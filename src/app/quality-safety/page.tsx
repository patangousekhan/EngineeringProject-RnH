import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Qhse } from "@/components/sections/qhse";

export const metadata: Metadata = {
  title: "Quality & Safety",
  description:
    "Quality assurance, health and safety and environmental practices at RnH Engineering & Projects.",
  alternates: { canonical: "/quality-safety" },
};

export default function QualitySafetyPage() {
  return (
    <>
      <PageHero page="qualitySafety" />
      <Qhse index="01" />
    </>
  );
}
