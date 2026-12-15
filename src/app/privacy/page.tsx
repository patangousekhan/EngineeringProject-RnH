import { LegalPage, type LegalSection } from "@/components/legal-page";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How RnH Engineering & Projects collects, uses and protects the personal data you share through this website.",
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    heading: "Introduction",
    body: [
      `${company.name} ("RnH", "we", "us" or "our") respects your privacy. This Privacy Policy explains what personal data we collect through ${company.website} (the "Website"), why we collect it, how we protect it and the choices you have. It is written in line with the Digital Personal Data Protection Act, 2023 and the rules made under it.`,
    ],
  },
  {
    heading: "Information We Collect",
    body: [
      "We only collect the information you choose to give us when you send an enquiry through the Website, or contact us by email, phone or WhatsApp:",
      [
        "Your name, company name, email address and phone number",
        "The service you are interested in and the project details you write",
        "Any other information you include in your message",
      ],
      "Like most websites, our hosting provider automatically records basic technical data for security and performance, such as IP address, browser type, device type and the pages visited.",
    ],
  },
  {
    heading: "How We Use Your Information",
    body: [
      [
        "To reply to your enquiry and understand your requirement",
        "To prepare quotations, proposals and contracts you have asked for",
        "To communicate with you about an ongoing or proposed project",
        "To keep records of our business communication",
        "To keep the Website secure and prevent spam or misuse",
        "To meet our legal, tax and regulatory obligations",
      ],
      "We do not sell, rent or trade your personal data, and we do not use it for unrelated marketing.",
    ],
  },
  {
    heading: "Consent",
    body: [
      "By submitting the enquiry form or contacting us, you consent to us using your information for the purposes above. You can withdraw your consent at any time by emailing us. Withdrawing consent does not affect anything we did before you withdrew it, but we may not be able to continue responding to your enquiry.",
    ],
  },
  {
    heading: "Sharing of Information",
    body: [
      "We share personal data only where needed to run the Website and respond to you:",
      [
        "Web3Forms, which delivers enquiry form submissions to our email inbox",
        "Our email and website hosting providers",
        "Government authorities, courts or regulators, when required by law",
      ],
      "These providers process data on our behalf and under their own privacy and security commitments.",
    ],
  },
  {
    heading: "Cookies & Third-Party Content",
    body: [
      "We do not use advertising or tracking cookies. The contact page displays a map from Google Maps, and links to LinkedIn and WhatsApp open those services. These third parties may set their own cookies or collect data when you use them, under their own privacy policies.",
    ],
  },
  {
    heading: "Data Security",
    body: [
      "The Website is served over a secure HTTPS connection, and access to enquiry data is limited to the people at RnH who need it to respond to you. We take reasonable security measures to protect your data, but no method of transmission or storage over the internet is completely secure.",
    ],
  },
  {
    heading: "Data Retention",
    body: [
      "We keep enquiry details only for as long as needed to respond to you and manage any resulting business relationship, and for any longer period required by Indian tax, accounting or company law. When the data is no longer needed, we delete it.",
    ],
  },
  {
    heading: "Your Rights",
    body: [
      "Under the Digital Personal Data Protection Act, 2023, you have the right to:",
      [
        "Ask for a summary of the personal data we hold about you and how we use it",
        "Ask us to correct, complete or update inaccurate or incomplete data",
        "Ask us to erase your data, unless we must keep it by law",
        "Withdraw your consent at any time",
        "Raise a grievance with us about how your data is handled",
        "Nominate another person to exercise these rights on your behalf",
      ],
      "To use any of these rights, email us at the address below. We may ask you to confirm your identity before acting on the request.",
    ],
  },
  {
    heading: "Grievance Redressal",
    body: [
      `If you have a concern about how we handle your personal data, please write to us at ${company.email} with the subject line "Privacy Grievance". We will acknowledge your grievance and respond as soon as possible, and in any case within the time required by law. If you are not satisfied with our response, you may approach the Data Protection Board of India.`,
    ],
  },
  {
    heading: "Children's Privacy",
    body: [
      "The Website is meant for businesses and adults. We do not knowingly collect personal data from anyone under 18 years of age. If you believe a child has sent us personal data, please contact us and we will delete it.",
    ],
  },
  {
    heading: "Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new \"Last updated\" date.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="15 December 2026" sections={sections} />;
}
