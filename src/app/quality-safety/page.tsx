import { PageHero } from "@/components/page-hero";
import { Qhse } from "@/components/sections/qhse";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quality & Safety",
  description:
    "Quality assurance, health and safety and environmental practices at RnH Engineering & Projects.",
  path: "/quality-safety",
  image: "/photos/qhse.jpg",
});

export default function QualitySafetyPage() {
  return (
    <>
      <PageHero page="qualitySafety" />
      <Qhse index="01" />
    </>
  );
}
