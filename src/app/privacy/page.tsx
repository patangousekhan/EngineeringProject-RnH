import { PageHero } from "@/components/page-hero";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How RnH Engineering & Projects collects, uses and protects personal data shared through this website.",
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      `This website is operated by ${company.name} ("RnH", "we", "us"), a company incorporated in India with its head office in Kampli, Hospet, Bellary, Karnataka. This policy explains how we handle personal data shared with us through ${company.website}, in line with the Digital Personal Data Protection Act, 2023.`,
    ],
  },
  {
    heading: "What we collect",
    body: [
      "We only collect what you choose to send us through the enquiry form, by email, phone or WhatsApp:",
      [
        "Your name, company name, email address and phone number",
        "The service you are interested in and the project details you write",
        "Basic technical data your browser sends with any web request, such as IP address and browser type",
      ],
      "We do not use advertising or tracking cookies on this website.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      [
        "To reply to your enquiry and discuss your requirement",
        "To prepare quotations, proposals and contracts you have asked for",
        "To keep a record of our communication with you",
      ],
      "We do not sell or rent your personal data, and we do not use it for unrelated marketing.",
    ],
  },
  {
    heading: "Services that process your data",
    body: [
      "Enquiry form submissions are delivered to our email inbox through Web3Forms (web3forms.com). The contact page shows maps from Google Maps, and the WhatsApp button opens WhatsApp. Each of these providers handles data under its own privacy policy.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep enquiry details for as long as needed to respond and to manage any resulting business relationship, and for the period required by Indian tax and company law for business records. Enquiries that do not lead to work are deleted within 24 months.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You can ask us to access, correct or delete the personal data we hold about you, or withdraw your consent to us using it. Email us at the address below and we will respond within 30 days.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The date at the top shows when it was last changed.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero page="privacy" />
      <LegalPage updated="15 December 2026" sections={sections} />
    </>
  );
}
