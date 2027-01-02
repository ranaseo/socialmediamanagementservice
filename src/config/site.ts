/**
 * Central business configuration.
 *
 * Starting values for the business details. Once they are edited in /admin
 * (Business details), the edited values are used instead: read them with
 * `(await getContent()).site`, not from this file.
 *
 * Values set to `null` are not displayed and are left out of JSON-LD.
 * Replace them only with verified information. Do not invent an address, ABN,
 * phone number, founding year or credentials.
 */

export type SocialProfile = {
  platform: "facebook" | "instagram" | "linkedin" | "tiktok" | "pinterest" | "youtube" | "x";
  url: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  /** Public profile URL used for Person schema `sameAs`. */
  profileUrl?: string;
};

export const siteConfig = {
  /** Production origin. Used for canonicals, sitemap, robots and Open Graph. */
  url: "https://www.socialmediamanagementservice.com.au", // matches the primary domain set in Vercel
  domain: "socialmediamanagementservice.com.au",
  name: "Social Media Management Service",
  shortName: "SMM Service",
  legalName: null as string | null, // e.g. "Example Pty Ltd" once registered
  tagline: "Social media management for Australian businesses",
  description:
    "Social Media Management Service is an Australian social media management agency. We plan, create, publish and report on social media content for small businesses, eCommerce brands and professional service providers across Australia.",
  locale: "en_AU",
  language: "en-AU",
  country: "Australia",
  countryCode: "AU",
  /** Service coverage. The business works remotely with clients Australia-wide. */
  areaServed: ["Australia"],
  serviceModel: "Remote service for businesses across Australia",

  contact: {
    /** Verified public email. While null, forms are the only contact method shown. */
    email: "info@socialmediamanagementservice.com.au" as string | null,
    /** Verified phone in E.164 format, e.g. "+61400000000". Enables click-to-call. */
    phone: null as string | null,
    /** Display version of the phone number, e.g. "0400 000 000". */
    phoneDisplay: null as string | null,
    /** Verified WhatsApp number in international format without "+", e.g. "61400000000". */
    whatsapp: "8801750423058" as string | null,
    /** Business hours shown on the contact page. */
    hours: "Monday to Friday, 9am to 5pm AEST" as string | null,
    /** Only add a street address if it is a verified place of business. */
    address: null as null | {
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
    },
  },

  /** Australian Business Number. Leave null until verified. */
  abn: null as string | null,
  /** Year the business started. Leave null until verified. */
  foundingYear: null as number | null,

  /** Official business profiles. Add only real, owned profiles. */
  social: [] as SocialProfile[],

  /** Genuine team members (used for About page and Person/author schema). */
  team: [] as TeamMember[],

  /** Default author shown on articles until named authors are added. */
  defaultAuthor: {
    name: "Social Media Management Service Editorial Team",
    role: "Social media strategists",
    bio: "Articles are written and reviewed by the strategists who plan and manage client social media accounts. Named author profiles will be added here.",
  },

  /** Brand assets */
  logo: "/brand/avatar-square.png",
  ogImage: "/opengraph-image",
} as const;

export type SiteConfig = typeof siteConfig;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
