import { siteConfig, absoluteUrl } from "@/config/site";
import type { Site } from "@/lib/cms/build-content";
import type { Faq, Post, Service } from "@/types";

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

type Json = Record<string, unknown>;

function clean<T extends Json>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0)),
  ) as T;
}

/** Organization + ProfessionalService entity. Only verified fields are emitted. */
export function organizationSchema(site: Site): Json {
  const c = site.contact;
  return clean({
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    legalName: site.legalName,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl("/opengraph-image"),
    description: site.description,
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Country", name })),
    knowsAbout: [
      "Social media management",
      "Social media marketing",
      "Social media content creation",
      "Social media advertising",
      "Social media strategy",
      "Community management",
      "Social media analytics",
    ],
    email: c.email,
    telephone: c.phone,
    foundingDate: site.foundingYear ? String(site.foundingYear) : null,
    taxID: site.abn,
    address: c.address ? { "@type": "PostalAddress", addressCountry: "AU", ...c.address } : null,
    sameAs: site.social.map((s) => s.url),
    contactPoint: c.email || c.phone
      ? [clean({ "@type": "ContactPoint", contactType: "sales", email: c.email, telephone: c.phone, areaServed: "AU", availableLanguage: "English" })]
      : null,
  });
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema({ path, name, description, type = "WebPage" }: { path: string; name: string; description: string; type?: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: Pick<Service, "name" | "answer" | "slug">, path: string, serviceType?: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: service.name,
    serviceType: serviceType ?? service.name,
    description: service.answer,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Australia" },
  };
}

export function articleSchema(post: Post): Json {
  const path = `/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.updated || post.published,
    inLanguage: siteConfig.language,
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(post.image || `${path}/opengraph-image`),
    author: { "@type": "Organization", name: siteConfig.defaultAuthor.name, url: absoluteUrl("/about") },
    publisher: { "@id": ORG_ID },
    ...(post.tags?.length ? { keywords: post.tags } : {}),
  };
}

/**
 * FAQPage markup. Google limits FAQ rich results to authoritative government
 * and health sites, but the markup remains valid and helps machines read the
 * Q&A. It is only emitted on pages where the FAQs are visible on the page.
 */
export function faqSchema(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function personSchema(person: { name: string; role: string; profileUrl?: string }): Json {
  return clean({
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    worksFor: { "@id": ORG_ID },
    sameAs: person.profileUrl ? [person.profileUrl] : null,
  });
}
