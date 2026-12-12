import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Services } from "@/components/sections/services";
import { Comparison } from "@/components/home/comparison";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Engineering design, project management, fabrication, erection and commissioning, maintenance and testing, repair and overhaul, field services and industrial supply.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero page="services" />
      <Services index="01" />
      <Comparison index="02" />
    </>
  );
}
