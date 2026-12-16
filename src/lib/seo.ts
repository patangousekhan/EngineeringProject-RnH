import type { Metadata, MetadataRoute } from "next";
import { company, industries, type PageKey } from "@/lib/content";

/** The live address. rnheprojects.com redirects here (set in Vercel → Domains). */
export const SITE_URL = "https://www.rnheprojects.com";
export const SITE_NAME = "RnH Engineering & Projects";
export const LEGAL_NAME = company.name;

/** Other ways people write the company name; used in structured data, not stuffed into copy. */
export const ALTERNATE_NAMES = [
  "RnH Engineering & Projects Pvt. Ltd.",
  "RnH Engineering & Projects Pvt Ltd",
  "RnH Engineering and Projects Private Limited",
  "RnH Engineering and Projects Pvt. Ltd.",
  "RnH Engineering and Projects",
  "RnH Engineering",
  "RnH Projects",
  "RNH Engineering & Projects",
  "rnheprojects",
];

export const DEFAULT_DESCRIPTION =
  "RnH Engineering & Projects Pvt. Ltd.: industrial engineering, fabrication, erection, testing and maintenance, from concept to commissioning. Kampli, Bellary, Karnataka.";

export const KEYWORDS = [
  "RnH Engineering & Projects",
  "RnH Engineering & Projects Private Limited",
  "RnH Engineering & Projects Pvt Ltd",
  "RnH Engineering and Projects",
  "RnH Projects",
  "rnheprojects",
  "engineering company in Bellary",
  "engineering company in Karnataka",
  "fabrication and erection contractor",
  "industrial maintenance services",
  "EPC contractor Karnataka",
  "turnkey engineering projects",
  "rotating equipment maintenance",
  "static equipment erection",
  "piping fabrication",
  "structural steel fabrication",
  "NDT testing services",
  "steel plant maintenance",
  "Hospet",
  "Bellary",
  "Kampli",
  "Tornagallu",
];

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "RnH Engineering & Projects Pvt. Ltd. – Where Engineering Meets Execution",
};

/** Square logo for Google's Organization logo (min 112×112, crawlable). */
export const LOGO = { url: `${SITE_URL}/images/logo-mark.png`, width: 360, height: 360 };

export const PAGE_PATHS: Record<PageKey, string> = {
  about: "/about",
  services: "/services",
  capabilities: "/capabilities",
  industries: "/industries",
  qualitySafety: "/quality-safety",
  contact: "/contact",
  projects: "/projects",
};

/** Pages listed in sitemap.xml. /projects stays out while it is a placeholder (it is noindex). */
export const SITEMAP_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/capabilities", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/quality-safety", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

/**
 * Per-page metadata, including Open Graph and Twitter tags, so every page
 * has its own title, description, canonical URL and preview image.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const images = image ? [{ url: image, alt: fullTitle }] : [OG_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

function postalAddress(lines: readonly string[], locality: string, postalCode: string) {
  return {
    "@type": "PostalAddress",
    streetAddress: lines.slice(0, 2).join(" ").replace(/,\s*$/, ""),
    addressLocality: locality,
    addressRegion: "Karnataka",
    postalCode,
    addressCountry: "IN",
  };
}

/** Organization + WebSite structured data, rendered once in the root layout. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: LEGAL_NAME,
      legalName: LEGAL_NAME,
      alternateName: ALTERNATE_NAMES,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: LOGO.url,
        contentUrl: LOGO.url,
        width: LOGO.width,
        height: LOGO.height,
        caption: SITE_NAME,
      },
      image: { "@id": `${SITE_URL}/#logo` },
      description: DEFAULT_DESCRIPTION,
      slogan: company.tagline,
      email: company.email,
      telephone: company.phone.replace(/\s+/g, ""),
      foundingDate: "2026-11-27",
      taxID: "29AAQCR5847P1Z5",
      identifier: [
        { "@type": "PropertyValue", propertyID: "CIN", value: "U71100KA2026PTC232138" },
        { "@type": "PropertyValue", propertyID: "GSTIN", value: "29AAQCR5847P1Z5" },
      ],
      address: postalAddress(company.headOffice.lines, "Kampli, Hospet, Bellary", "583132"),
      location: [
        {
          "@type": "Place",
          name: `${company.headOffice.label} – ${SITE_NAME}`,
          address: postalAddress(company.headOffice.lines, "Kampli, Hospet, Bellary", "583132"),
        },
        {
          "@type": "Place",
          name: `${company.centralOffice.label} – ${SITE_NAME}`,
          address: postalAddress(company.centralOffice.lines, "Tornagallu, Sandur, Bellary", "583123"),
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: company.phone.replace(/\s+/g, ""),
        email: company.email,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
      areaServed: { "@type": "Country", name: "India" },
      knowsAbout: [
        ...company.disciplines,
        "Rotating equipment",
        "Static equipment",
        "Piping fabrication",
        "Structural steel",
        "Electrical and instrumentation",
        "NDT testing",
        "HVAC and crane maintenance",
        ...industries.map((i) => i.title),
      ],
      sameAs: ["https://www.linkedin.com/company/rnheprojects"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: [LEGAL_NAME, "RnH Engineering & Projects Pvt. Ltd.", "rnheprojects"],
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** BreadcrumbList for an inner page (Home → page). */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped as Next.js recommends. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
