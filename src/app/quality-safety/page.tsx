import { PageHero } from "@/components/page-hero";
import { Qhse } from "@/components/sections/qhse";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quality, Health, Safety & Environment",
  description:
    "Quality assurance, health and safety and environmental (QHSE) practices at RnH Engineering & Projects Pvt. Ltd. on every engineering, fabrication and maintenance job.",
  path: "/quality-safety",
});

export default function QualitySafetyPage() {
  return (
    <>
      <PageHero page="qualitySafety" />
      <Qhse index="01" />
    </>
  );
}
