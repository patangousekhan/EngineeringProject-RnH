import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { About } from "@/components/sections/about";
import { WhyChoose } from "@/components/sections/why-choose";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "RnH Engineering & Projects is an engineering, fabrication, erection, testing and maintenance company from Kampli, Hospet, Bellary — one accountable partner from concept to commissioning.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero page="about" />
      <About index="01" />
      <WhyChoose index="02" />
    </>
  );
}
