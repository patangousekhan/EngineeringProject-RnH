import { PageHero } from "@/components/page-hero";
import { Services } from "@/components/sections/services";
import { CtaBand } from "@/components/sections/cta-band";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Engineering, Fabrication & Maintenance Services",
  description:
    "Engineering design, project management, fabrication, erection and commissioning, maintenance, testing, repair and field services from RnH Engineering & Projects.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero page="services" />
      <Services index="01" />
      <CtaBand />
    </>
  );
}
