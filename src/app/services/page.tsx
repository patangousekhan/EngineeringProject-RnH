import { PageHero } from "@/components/page-hero";
import { Services } from "@/components/sections/services";
import { CtaBand } from "@/components/sections/cta-band";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Engineering design, project management, fabrication, erection and commissioning, maintenance and testing, repair and overhaul, field services and industrial supply.",
  path: "/services",
  image: "/photos/service-design.jpg",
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
