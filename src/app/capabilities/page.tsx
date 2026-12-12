import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Capabilities } from "@/components/sections/capabilities";
import { Testing } from "@/components/sections/testing";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Engineering, fabrication, electrical and automation, erection and site capabilities, plus mechanical, electrical and NDT testing.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero page="capabilities" />
      <Capabilities index="01" />
      <Testing />
    </>
  );
}
