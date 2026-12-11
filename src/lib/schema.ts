import { COMPANY, SITE, type Faq } from "@/data/site";

// Structured data. Each page emits one graph: the site, the person, the company
// and the page's own nodes, joined by stable @ids so search engines and AI
// assistants resolve every page to the same person and company.

export const abs = (path: string) => new URL(path, import.meta.env.SITE).toString();

export const ID = {
  website: abs("/#website"),
  person: abs("/#person"),
  company: `${COMPANY.url}#organization`,
};

/** A YYYY-MM-DD date as midnight IST. */
export const isoDate = (date: string) => `${date}T00:00:00+05:30`;

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export interface Crumb {
  label: string;
  href?: string;
}

export const websiteNode = () => ({
  "@type": "WebSite",
  "@id": ID.website,
  url: abs("/"),
  name: SITE.name,
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": ID.person },
});

export const personNode = () => ({
  "@type": "Person",
  "@id": ID.person,
  name: SITE.name,
  alternateName: SITE.alternateName,
  url: abs("/about/"),
  image: { "@type": "ImageObject", url: abs("/manjunath-p.jpg"), width: 960, height: 960 },
  jobTitle: SITE.jobTitle,
  description: SITE.description,
  worksFor: { "@id": ID.company },
  knowsAbout: SITE.knowsAbout,
  sameAs: [SITE.linkedin],
  ...(SITE.certifications.length
    ? {
        hasCredential: SITE.certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
      }
    : {}),
});

export const companyNode = () => ({
  "@type": "Organization",
  "@id": ID.company,
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  url: COMPANY.url,
  description: COMPANY.description,
  founder: { "@id": ID.person },
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: COMPANY.locality,
    addressRegion: COMPANY.region,
    addressCountry: COMPANY.country,
  },
  sameAs: COMPANY.sameAs,
});

export const breadcrumbNode = (pageUrl: string, items: Crumb[]) => ({
  "@type": "BreadcrumbList",
  "@id": `${pageUrl}#breadcrumb`,
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.label,
    ...(item.href ? { item: abs(item.href) } : {}),
  })),
});

// Google no longer shows FAQ rich results; other engines still read the type.
export const faqNode = (path: string, faqs: Faq[]) => ({
  "@type": "FAQPage",
  "@id": `${abs(path)}#faq`,
  isPartOf: { "@id": ID.website },
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const pageNode = (path: string, name: string, description: string, extra: Record<string, unknown> = {}) => ({
  "@type": "WebPage",
  "@id": `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  isPartOf: { "@id": ID.website },
  inLanguage: "en",
  ...extra,
});

export const listNode = (path: string, name: string, description: string, items: { name: string; href: string }[]) =>
  pageNode(path, name, description, {
    "@type": "CollectionPage",
    about: { "@id": ID.person },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: abs(item.href) })),
    },
  });
