import { PageHero } from "@/components/page-hero";
import { About } from "@/components/sections/about";
import { Leadership } from "@/components/sections/leadership";
import { Vision } from "@/components/sections/vision";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us – Company Profile & Directors",
  description:
    "RnH Engineering & Projects Private Limited: company details, directors, vision, mission and values. Engineering, fabrication, erection, testing and maintenance from Kampli, Hospet, Bellary.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero page="about" />
      <About index="01" />
      <Leadership index="02" />
      <Vision index="03" />
    </>
  );
}
