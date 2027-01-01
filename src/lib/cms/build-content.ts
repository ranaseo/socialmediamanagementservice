import { siteConfig, type SocialProfile, type TeamMember } from "@/config/site";
import { caseStudies } from "@/data/case-studies";
import { generalFaqs } from "@/data/faqs";
import { homeDefaults } from "@/data/home";
import { industries } from "@/data/industries";
import * as pages from "@/data/pages";
import { posts } from "@/data/posts";
import { pricingNotes, pricingTiers } from "@/data/pricing";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import type { CaseStudy, Faq, Industry, Post, PricingTier, Service, Testimonial } from "@/types";
import { coerceSection, sections } from "./schema";
import type { ContentDoc } from "./store";

type Business = {
  email: string;
  phone: string;
  whatsapp: string;
  hours: string;
  description: string;
  serviceModel: string;
  legalName: string;
  abn: string;
  foundingYear: number | null;
  address: { streetAddress: string; addressLocality: string; addressRegion: string; postalCode: string };
  social: SocialProfile[];
  team: TeamMember[];
};

const c = siteConfig.contact;
const businessDefaults: Business = {
  email: c.email ?? "",
  phone: c.phoneDisplay ?? c.phone ?? "",
  whatsapp: c.whatsapp ? `+${c.whatsapp}` : "",
  hours: c.hours ?? "",
  description: siteConfig.description,
  serviceModel: siteConfig.serviceModel,
  legalName: siteConfig.legalName ?? "",
  abn: siteConfig.abn ?? "",
  foundingYear: siteConfig.foundingYear,
  address: c.address ?? { streetAddress: "", addressLocality: "", addressRegion: "", postalCode: "" },
  social: siteConfig.social,
  team: siteConfig.team,
};

/** Built-in content for every section, used until the section is edited in /admin. */
const defaults = {
  posts: posts as Post[],
  services: services as Service[],
  industries: industries as Industry[],
  pricing: { tiers: pricingTiers as PricingTier[], notes: pricingNotes },
  testimonials: testimonials as Testimonial[],
  caseStudies: caseStudies as CaseStudy[],
  faqs: generalFaqs as Faq[],
  home: homeDefaults,
  about: pages.aboutDefaults,
  contact: pages.contactDefaults,
  pricingPage: pages.pricingPageDefaults,
  processPage: pages.processPageDefaults,
  servicesPage: pages.servicesPageDefaults,
  industriesPage: pages.industriesPageDefaults,
  blogPage: pages.blogPageDefaults,
  portfolioPage: pages.portfolioPageDefaults,
  faqsPage: pages.faqsPageDefaults,
  resourcesPage: pages.resourcesPageDefaults,
  privacy: pages.privacyDefaults,
  terms: pages.termsDefaults,
  business: businessDefaults,
};

export type SectionValues = typeof defaults;
export type SectionKey = keyof SectionValues;

/** Every section with edits applied, exactly as the editor shows it. */
export function buildSections(doc: ContentDoc): SectionValues {
  const out: Record<string, unknown> = {};
  for (const section of sections) {
    const fallback = defaults[section.key as SectionKey];
    const saved = doc.sections[section.key]?.data;
    out[section.key] = saved === undefined || saved === null ? fallback : coerceSection(section, saved, fallback);
  }
  return out as SectionValues;
}

/** Australian numbers typed as 04… or 02… become +61…; anything else keeps its digits. */
export function toE164(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (phone.trim().startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.startsWith("0")) return `+61${digits.slice(1)}`;
  return `+${digits}`;
}

function buildSite(b: Business) {
  const phone = toE164(b.phone);
  const hasAddress = Object.values(b.address).every(Boolean);
  return {
    ...siteConfig,
    description: b.description,
    serviceModel: b.serviceModel,
    legalName: b.legalName || null,
    abn: b.abn || null,
    foundingYear: b.foundingYear,
    contact: {
      email: b.email || null,
      phone,
      phoneDisplay: b.phone || null,
      whatsapp: toE164(b.whatsapp)?.slice(1) ?? null,
      hours: b.hours || null,
      address: hasAddress ? b.address : null,
    },
    social: b.social,
    team: b.team,
  };
}

export type Site = ReturnType<typeof buildSite>;

function readingMinutes(post: Post) {
  const words = (b: { heading: string; body: string[]; list?: string[] }) => [b.heading, ...b.body, ...(b.list ?? [])];
  const parts = [post.answer, ...post.sections.flatMap((s) => [...words(s), ...(s.subsections ?? []).flatMap(words)]), ...post.faqs.flatMap((f) => [f.question, f.answer])];
  return Math.max(1, Math.round(parts.join(" ").split(/\s+/).length / 200));
}

/** What the public website reads: drafts and unapproved reviews are removed here. */
export function buildContent(doc: ContentDoc) {
  const s = buildSections(doc);
  return {
    ...s,
    site: buildSite(s.business),
    posts: s.posts.filter((p) => !p.draft).map((p) => ({ ...p, readingMinutes: p.readingMinutes || readingMinutes(p) })),
    testimonials: s.testimonials.filter((t) => t.verified),
  };
}

export type Content = ReturnType<typeof buildContent>;
