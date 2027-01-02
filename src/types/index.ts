import type { PlatformKey } from "@/components/ui/platform-paths";

export type IconName =
  | "layout-dashboard"
  | "megaphone"
  | "facebook"
  | "instagram"
  | "linkedin"
  | "tiktok"
  | "pinterest"
  | "youtube"
  | "pen-tool"
  | "compass"
  | "target"
  | "user-cog"
  | "messages-square"
  | "bar-chart-3"
  | "store"
  | "shopping-bag"
  | "utensils"
  | "home"
  | "heart-pulse"
  | "sparkles"
  | "briefcase"
  | "shopping-cart"
  | "graduation-cap"
  | "wrench";

export type Faq = { question: string; answer: string };

export type ContentBlock = {
  heading: string;
  /** Paragraphs of body copy. Can include links as [text](/path). */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
  /** Optional 4:3 image (1200 x 900), in /public or uploaded in /admin, rendered at the end of the section. Blog posts only. */
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  /** Optional H3 blocks rendered after the list. Blog posts only. */
  subsections?: { heading: string; body: string[]; list?: string[] }[];
};

export type SeoFields = {
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: IconName;
  platform?: PlatformKey;
  /** Card description (one or two sentences). */
  summary: string;
  h1: string;
  /** Answer-first introduction: a direct, quotable definition. */
  answer: string;
  intro: string[];
  whoFor: string[];
  deliverables: { title: string; text: string }[];
  sections: ContentBlock[];
  faqs: Faq[];
  related: string[];
  industries: string[];
  seo: SeoFields;
  featured?: boolean;
};

export type Industry = {
  slug: string;
  name: string;
  shortName: string;
  icon: IconName;
  summary: string;
  h1: string;
  answer: string;
  intro: string[];
  challenges: { title: string; text: string }[];
  approach: ContentBlock[];
  contentIdeas: string[];
  platforms: PlatformKey[];
  faqs: Faq[];
  services: string[];
  seo: SeoFields;
};

export type PricingTier = {
  id: "starter" | "growth" | "premium";
  name: string;
  /** Monthly price in AUD excluding GST. `null` shows "Price on enquiry". */
  priceMonthly: number | null;
  bestFor: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** Topic labels shown on the article. There are no tag archive pages, to avoid thin pages. */
  tags?: string[];
  published: string;
  updated?: string;
  /** 0 or null: worked out from the text. */
  readingMinutes: number | null;
  primaryKeyword: string;
  answer: string;
  sections: ContentBlock[];
  faqs: Faq[];
  relatedServices: string[];
  /** Drafts are visible in /admin only. */
  draft?: boolean;
  /** Optional 16:9 cover (1600 x 900), in /public or uploaded in /admin. */
  image?: string;
  imageAlt?: string;
};

export type CaseStudy = {
  slug: string;
  isSample: boolean;
  client: string;
  industry: string;
  overview: string;
  objectives: string[];
  challenges: string[];
  strategy: string[];
  execution: string[];
  campaign: string;
  results: string[];
  image?: string;
  imageAlt?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  business: string;
  /** Must be true for the testimonial to be displayed publicly. */
  verified: boolean;
};
