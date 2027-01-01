/**
 * Describes everything that can be edited in /admin. The editor UI, the
 * server-side validation and the merge with the built-in defaults all read this
 * file, so adding an editable field means adding it here and using it in a page.
 */

export type OptionSource = "services" | "industries";
type Option = { value: string; label: string };

type Base = { key: string; label: string; help?: string; required?: boolean };

export type Field =
  | (Base & { type: "text" | "textarea"; max?: number; ideal?: number })
  | (Base & { type: "paragraphs" | "lines" })
  | (Base & { type: "toggle" })
  | (Base & { type: "number" })
  | (Base & { type: "date" })
  | (Base & { type: "phone" | "email" | "url" })
  | (Base & { type: "slug"; from: string; prefix: string })
  | (Base & { type: "select"; options: Option[] | OptionSource })
  | (Base & { type: "multi"; options: Option[] | OptionSource })
  | (Base & { type: "image" })
  | (Base & { type: "hidden" })
  | (Base & { type: "group"; fields: Field[]; collapsed?: boolean })
  | (Base & { type: "list"; fields: Field[]; itemName: string; titleKey: string; fixed?: boolean });

type SectionBase = {
  key: string;
  label: string;
  group: "Content" | "Pages" | "Business";
  description: string;
  /** Public page this content appears on. */
  view: string;
};

export type SingleSection = SectionBase & { kind: "single"; fields: Field[] };
export type CollectionSection = SectionBase & {
  kind: "collection";
  fields: Field[];
  itemName: string;
  titleKey: string;
  subtitleKey?: string;
  /** Minimum number of visible items. The site needs at least one for some page types. */
  min?: number;
  viewItem?: string;
};
export type Section = SingleSection | CollectionSection;

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
export type JsonObject = { [key: string]: Json };

/* ---------- Reusable field sets ---------- */

const text = (key: string, label: string, extra: Partial<Base> & { max?: number; ideal?: number } = {}): Field => ({ type: "text", key, label, ...extra });
const area = (key: string, label: string, extra: Partial<Base> & { max?: number; ideal?: number } = {}): Field => ({ type: "textarea", key, label, ...extra });

const seo = (extra: Field[] = []): Field => ({
  type: "group",
  key: "seo",
  label: "Google search result",
  help: "The title and description people see on Google.",
  fields: [
    text("title", "SEO title", { required: true, ideal: 60, help: "Put your main keyword near the start." }),
    area("description", "Meta description", { required: true, ideal: 155, help: "One or two sentences that make people want to click." }),
    ...extra,
  ],
});

const faqs = (key = "faqs", label = "Questions and answers"): Field => ({
  type: "list",
  key,
  label,
  itemName: "question",
  titleKey: "question",
  fields: [text("question", "Question", { required: true }), area("answer", "Answer", { required: true })],
});

const cards = (key: string, label: string, itemName = "item", titleLabel = "Title"): Field => ({
  type: "list",
  key,
  label,
  itemName,
  titleKey: "title",
  fields: [text("title", titleLabel, { required: true }), area("text", "Text", { required: true })],
});

const LINK_HELP = " To add a link, type [link text](/contact) or [link text](https://example.com).";

const blockFields = (links: boolean): Field[] => [
  text("heading", "Heading", { required: true }),
  { type: "paragraphs", key: "body", label: "Text", help: `Leave an empty line to start a new paragraph.${links ? LINK_HELP : ""}` },
  { type: "lines", key: "list", label: "Bullet points", help: "Optional. One bullet per line." },
];

const blocks = (key: string, label: string, { links = false, extra = [] }: { links?: boolean; extra?: Field[] } = {}): Field => ({
  type: "list",
  key,
  label,
  itemName: "section",
  titleKey: "heading",
  fields: [...blockFields(links), ...extra],
});

/** Only blog posts show these. */
const articleExtras: Field[] = [
  { type: "list", key: "subsections", label: "Smaller sections inside this one", help: "Optional. Shown after the bullet points.", itemName: "smaller section", titleKey: "heading", fields: blockFields(true) },
  { type: "image", key: "image", label: "Section image", help: "Optional. Shown at the end of this section." },
  text("imageAlt", "Describe the section image", { help: "For people using screen readers, and for Google Images." }),
  text("imageCaption", "Caption under the image"),
];

const hero: Field[] = [
  text("eyebrow", "Small label above the heading"),
  text("title", "Main heading (H1)", { required: true }),
  area("intro", "Introduction"),
];

const cta: Field = {
  type: "group",
  key: "cta",
  label: "Call to action at the bottom",
  fields: [text("title", "Heading", { required: true }), area("text", "Text")],
};

const homeSection = (key: string, label: string, fields: Field[]): Field => ({
  type: "group",
  key,
  label,
  collapsed: true,
  fields: [{ type: "toggle", key: "show", label: "Show this section on the homepage" }, text("eyebrow", "Small label"), text("title", "Heading", { required: true }), ...fields],
});

const platformOptions: Option[] = [
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "tiktok", label: "TikTok" },
  { value: "pinterest", label: "Pinterest" },
  { value: "youtube", label: "YouTube" },
];

const iconOptions: Option[] = [
  ["layout-dashboard", "Dashboard"], ["megaphone", "Megaphone"], ["pen-tool", "Pen"], ["compass", "Compass"], ["target", "Target"], ["user-cog", "Person with cog"],
  ["messages-square", "Messages"], ["bar-chart-3", "Bar chart"], ["store", "Shop"], ["shopping-bag", "Shopping bag"], ["shopping-cart", "Shopping cart"], ["utensils", "Knife and fork"],
  ["home", "House"], ["heart-pulse", "Heart"], ["sparkles", "Sparkles"], ["briefcase", "Briefcase"], ["graduation-cap", "Graduation cap"], ["wrench", "Wrench"],
  ["facebook", "Facebook"], ["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["tiktok", "TikTok"], ["pinterest", "Pinterest"], ["youtube", "YouTube"],
].map(([value, label]) => ({ value, label }));

export const categoryOptions: Option[] = [
  ["social-media-management", "Social Media Management"], ["social-media-marketing", "Social Media Marketing"], ["facebook-marketing", "Facebook Marketing"],
  ["instagram-marketing", "Instagram Marketing"], ["linkedin-marketing", "LinkedIn Marketing"], ["tiktok-marketing", "TikTok Marketing"], ["content-creation", "Content Creation"],
  ["small-business-marketing", "Digital Marketing for Small Business"], ["social-media-strategy", "Social Media Strategy"], ["australian-business-marketing", "Australian Business Marketing"],
].map(([value, label]) => ({ value, label }));

const slug = (from: string, prefix: string): Field => ({
  type: "slug",
  key: "slug",
  label: "Page address",
  from,
  prefix,
  required: true,
  help: "Fixed after the first save, so Google and shared links keep working.",
});

const legal = (label: string, path: string, key: string): SingleSection => ({
  key,
  kind: "single",
  label,
  group: "Pages",
  view: path,
  description: "You can type {{business}}, {{email}}, {{abn}} or {{website}} and the site fills in your business details.",
  fields: [
    seo(),
    text("title", "Page heading", { required: true }),
    { type: "date", key: "updated", label: "Last updated", required: true },
    { type: "toggle", key: "showNotice", label: "Show the “template notice” box", help: "Turn this off once a legal professional has reviewed the page." },
    { type: "paragraphs", key: "intro", label: "Opening text", help: "Leave an empty line to start a new paragraph." },
    blocks("sections", "Sections"),
  ],
});

/* ---------- Sections ---------- */

export const sections: Section[] = [
  {
    key: "posts",
    kind: "collection",
    label: "Blog posts",
    group: "Content",
    description: "Write, edit, hide or delete articles.",
    view: "/blog",
    viewItem: "/blog/",
    itemName: "blog post",
    titleKey: "title",
    subtitleKey: "published",
    min: 1,
    fields: [
      text("title", "Title", { required: true, ideal: 60, help: "Also used as the title on Google." }),
      slug("title", "/blog/"),
      { type: "toggle", key: "draft", label: "Draft (hidden from the website)" },
      area("description", "Short description", { required: true, ideal: 155, help: "Shown on Google, on the blog page and under the title." }),
      { type: "image", key: "image", label: "Cover image", help: "Optional. A wide photo works best." },
      text("imageAlt", "Describe the image", { help: "For people using screen readers, and for Google Images." }),
      { type: "select", key: "category", label: "Category", required: true, options: categoryOptions },
      { type: "lines", key: "tags", label: "Topics", help: "Optional. One per line. Shown as small labels under the article." },
      { type: "date", key: "published", label: "Published on", required: true },
      { type: "date", key: "updated", label: "Updated on", help: "Fill this in after a real content update." },
      { type: "number", key: "readingMinutes", label: "Reading time in minutes", help: "Leave empty to work it out automatically." },
      text("primaryKeyword", "Main keyword", { help: "For your own notes. Not shown on the website." }),
      area("answer", "Quick answer", { required: true, help: "Two or three sentences that answer the main question. Shown in a box at the top." }),
      blocks("sections", "Article sections", { links: true, extra: articleExtras }),
      faqs(),
      { type: "multi", key: "relatedServices", label: "Related services", options: "services" },
    ],
  },
  {
    key: "services",
    kind: "collection",
    label: "Services",
    group: "Content",
    description: "Every service has its own page, and appears in the menu and footer.",
    view: "/services",
    viewItem: "/services/",
    itemName: "service",
    titleKey: "shortName",
    subtitleKey: "summary",
    min: 1,
    fields: [
      text("shortName", "Short name", { required: true, help: "Used in the menu, for example “Facebook Management”." }),
      text("name", "Full name", { required: true, help: "For example “Facebook Management Services”." }),
      slug("shortName", "/services/"),
      { type: "select", key: "icon", label: "Icon", required: true, options: iconOptions },
      { type: "toggle", key: "featured", label: "Show in the homepage service list" },
      seo([text("primaryKeyword", "Main keyword", { help: "For your own notes. Not shown on the website." }), { type: "lines", key: "secondaryKeywords", label: "Other keywords", help: "One per line. For your own notes." }]),
      area("summary", "Card description", { required: true, help: "One or two sentences." }),
      text("h1", "Main heading (H1)", { required: true }),
      area("answer", "Opening answer", { required: true, help: "Explain the service in two or three sentences." }),
      { type: "paragraphs", key: "intro", label: "Introduction", help: "Leave an empty line to start a new paragraph." },
      { type: "lines", key: "whoFor", label: "Who this service is for", help: "One per line." },
      cards("deliverables", "What’s included"),
      blocks("sections", "Page sections", { links: true }),
      faqs(),
      { type: "multi", key: "related", label: "Related services", options: "services" },
      { type: "multi", key: "industries", label: "Popular with these industries", options: "industries" },
    ],
  },
  {
    key: "industries",
    kind: "collection",
    label: "Industries",
    group: "Content",
    description: "Every industry has its own page, and appears in the menu and footer.",
    view: "/industries",
    viewItem: "/industries/",
    itemName: "industry",
    titleKey: "shortName",
    subtitleKey: "summary",
    min: 1,
    fields: [
      text("shortName", "Short name", { required: true, help: "Used in the menu, for example “Real Estate”." }),
      text("name", "Full name", { required: true, help: "For example “Social Media Management for Real Estate”." }),
      slug("shortName", "/industries/"),
      { type: "select", key: "icon", label: "Icon", required: true, options: iconOptions },
      seo([text("primaryKeyword", "Main keyword", { help: "For your own notes. Not shown on the website." }), { type: "lines", key: "secondaryKeywords", label: "Other keywords", help: "One per line. For your own notes." }]),
      area("summary", "Card description", { required: true }),
      text("h1", "Main heading (H1)", { required: true }),
      area("answer", "Opening answer", { required: true }),
      { type: "paragraphs", key: "intro", label: "Introduction", help: "Leave an empty line to start a new paragraph." },
      cards("challenges", "Common challenges", "challenge"),
      blocks("approach", "Our approach", { links: true }),
      { type: "lines", key: "contentIdeas", label: "Content ideas", help: "One per line." },
      { type: "multi", key: "platforms", label: "Recommended platforms", options: platformOptions },
      faqs(),
      { type: "multi", key: "services", label: "Recommended services", options: "services" },
    ],
  },
  {
    key: "pricing",
    kind: "single",
    label: "Prices and packages",
    group: "Content",
    description: "Shown on the homepage and the pricing page.",
    view: "/pricing",
    fields: [
      {
        type: "list",
        key: "tiers",
        label: "Packages",
        itemName: "package",
        titleKey: "name",
        fixed: true,
        fields: [
          { type: "hidden", key: "id", label: "" },
          text("name", "Package name", { required: true }),
          { type: "number", key: "priceMonthly", label: "Price per month in AUD, without GST", help: "Leave empty to show “Price on enquiry”." },
          { type: "toggle", key: "highlighted", label: "Mark as “Recommended”" },
          text("bestFor", "Best for", { required: true }),
          area("description", "Description", { required: true }),
          { type: "lines", key: "features", label: "What’s included", help: "One per line." },
        ],
      },
      { type: "lines", key: "notes", label: "Notes under the packages", help: "One per line. The first and last notes also show on the homepage." },
    ],
  },
  {
    key: "testimonials",
    kind: "collection",
    label: "Client reviews",
    group: "Content",
    description: "Add only real reviews, with the client’s written permission.",
    view: "/",
    itemName: "review",
    titleKey: "name",
    subtitleKey: "quote",
    fields: [
      area("quote", "Review", { required: true, help: "Use the client’s own words." }),
      text("name", "Client name", { required: true }),
      text("role", "Their role", { help: "For example “Owner”." }),
      text("business", "Business name"),
      { type: "toggle", key: "verified", label: "This is a genuine review and I have permission to publish it", help: "The review stays hidden until this is on." },
    ],
  },
  {
    key: "caseStudies",
    kind: "collection",
    label: "Portfolio",
    group: "Content",
    description: "Client projects on the portfolio page and homepage. Google can index the portfolio page once one real project is added.",
    view: "/portfolio",
    itemName: "project",
    titleKey: "client",
    subtitleKey: "industry",
    fields: [
      text("client", "Client name", { required: true }),
      { type: "hidden", key: "slug", label: "" },
      { type: "toggle", key: "isSample", label: "This is a sample, not a real client", help: "Samples are clearly labelled on the website." },
      text("industry", "Industry", { required: true }),
      { type: "image", key: "image", label: "Project image", help: "Optional." },
      text("imageAlt", "Describe the image"),
      area("overview", "Overview", { required: true }),
      { type: "lines", key: "objectives", label: "Objectives", help: "One per line." },
      { type: "lines", key: "challenges", label: "Challenges", help: "One per line." },
      { type: "lines", key: "strategy", label: "Strategy", help: "One per line." },
      { type: "lines", key: "execution", label: "Content execution", help: "One per line." },
      area("campaign", "Campaign"),
      { type: "lines", key: "results", label: "Results", help: "One per line. Use real numbers, with the time period." },
    ],
  },
  {
    key: "faqs",
    kind: "collection",
    label: "FAQs",
    group: "Content",
    description: "Questions on the FAQs page. Homepage questions are under Homepage.",
    view: "/faqs",
    itemName: "question",
    titleKey: "question",
    subtitleKey: "answer",
    min: 1,
    fields: [text("question", "Question", { required: true }), area("answer", "Answer", { required: true })],
  },
  {
    key: "home",
    kind: "single",
    label: "Homepage",
    group: "Pages",
    description: "Open a section to change its text, or turn it off to hide it.",
    view: "/",
    fields: [
      seo(),
      {
        type: "group",
        key: "hero",
        label: "Top of the page",
        fields: [
          text("eyebrow", "Small label"),
          text("title", "Main heading (H1)", { required: true }),
          area("text", "Text", { required: true }),
          text("primaryButton", "Main button", { required: true }),
          text("secondaryButton", "Second button", { required: true }),
        ],
      },
      homeSection("whatIs", "What is a social media management service?", [
        area("answer", "Highlighted answer"),
        area("text", "Text below the answer"),
        text("includedTitle", "List heading"),
        cards("included", "What’s included"),
        text("suitsTitle", "First box heading"),
        area("suitsText", "First box text"),
        text("notTitle", "Second box heading"),
        area("notText", "Second box text"),
      ]),
      homeSection("services", "Services", [
        area("intro", "Introduction"),
        {
          type: "list",
          key: "cards",
          label: "Main service cards",
          itemName: "card",
          titleKey: "title",
          fields: [text("title", "Title", { required: true }), { type: "select", key: "service", label: "Links to", options: "services", required: true }, { type: "lines", key: "points", label: "Points", help: "One per line." }],
        },
      ]),
      homeSection("platforms", "Platforms", [area("intro", "Introduction"), text("askTitle", "Question box heading"), area("askText", "Question box text")]),
      homeSection("mission", "Our mission", [area("intro", "Introduction")]),
      homeSection("portfolio", "Portfolio", [area("intro", "Introduction")]),
      homeSection("process", "Our process", [area("intro", "Introduction")]),
      homeSection("why", "Why choose us", [area("intro", "Introduction"), cards("benefits", "Benefits", "benefit")]),
      homeSection("comparison", "Comparison", [
        text("badTitle", "Left column heading"),
        text("goodTitle", "Right column heading"),
        { type: "list", key: "rows", label: "Rows", itemName: "row", titleKey: "good", fields: [text("bad", "What to watch out for", { required: true }), text("good", "How we work", { required: true })] },
      ]),
      homeSection("industries", "Industries", [area("intro", "Introduction")]),
      homeSection("pricing", "Pricing", [area("intro", "Introduction"), text("customTitle", "Custom plan heading"), area("customText", "Custom plan text")]),
      homeSection("commitments", "Our commitments (shown until you add a review)", [area("intro", "Introduction"), cards("items", "Commitments", "commitment")]),
      homeSection("faq", "FAQs", [text("helpTitle", "Help box heading"), area("helpText", "Help box text"), faqs()]),
      homeSection("blog", "Latest articles", []),
      homeSection("finalCta", "Closing call to action", [area("text", "Text")]),
    ],
  },
  {
    key: "about",
    kind: "single",
    label: "About",
    group: "Pages",
    description: "Add your team under Business details.",
    view: "/about",
    fields: [
      seo(),
      ...hero,
      text("whyTitle", "Our story heading"),
      { type: "paragraphs", key: "story", label: "Our story", help: "Leave an empty line to start a new paragraph." },
      text("valuesTitle", "Principles heading"),
      cards("values", "Principles", "principle"),
      text("teamTitle", "Team heading"),
      area("teamText", "Team text", { help: "Shown until you add team members under Business details." }),
      text("areasTitle", "Areas heading"),
      area("areasText", "Areas text"),
      { type: "lines", key: "areas", label: "Areas you serve", help: "One per line." },
      cta,
    ],
  },
  {
    key: "contact",
    kind: "single",
    label: "Contact",
    group: "Pages",
    description: "Your email, phone and hours are under Business details.",
    view: "/contact",
    fields: [seo(), ...hero, text("stepsTitle", "Steps heading"), { type: "lines", key: "steps", label: "What happens next", help: "One step per line." }, text("formTitle", "Form heading")],
  },
  {
    key: "pricingPage",
    kind: "single",
    label: "Pricing page",
    group: "Pages",
    description: "Text around the packages. The prices are under Prices and packages.",
    view: "/pricing",
    fields: [seo(), ...hero, text("customTitle", "Custom quote heading"), area("customText", "Custom quote text"), text("addOnsTitle", "Add-ons heading"), cards("addOns", "Add-ons", "add-on"), text("faqTitle", "FAQ heading"), faqs(), cta],
  },
  {
    key: "processPage",
    kind: "single",
    label: "Our process",
    group: "Pages",
    description: "The steps also show on the homepage.",
    view: "/process",
    fields: [
      seo(),
      ...hero,
      {
        type: "list",
        key: "steps",
        label: "Steps",
        itemName: "step",
        titleKey: "title",
        fields: [text("title", "Title", { required: true }), area("text", "Text", { required: true }), { type: "lines", key: "detail", label: "Points", help: "One per line." }],
      },
      text("onboardingTitle", "First month heading"),
      area("onboardingText", "First month text"),
      cards("onboarding", "First month timeline", "week"),
      text("faqTitle", "FAQ heading"),
      faqs(),
    ],
  },
  { key: "servicesPage", kind: "single", label: "Services page", group: "Pages", description: "The page that lists all services.", view: "/services", fields: [seo(), ...hero, cta] },
  {
    key: "industriesPage",
    kind: "single",
    label: "Industries page",
    group: "Pages",
    description: "The page that lists all industries.",
    view: "/industries",
    fields: [seo(), ...hero, text("otherTitle", "Bottom box heading"), area("otherText", "Bottom box text")],
  },
  { key: "blogPage", kind: "single", label: "Blog page", group: "Pages", description: "The page that lists all articles.", view: "/blog", fields: [seo(), ...hero] },
  { key: "portfolioPage", kind: "single", label: "Portfolio page", group: "Pages", description: "The introduction shows once you add a real project.", view: "/portfolio", fields: [seo(), ...hero] },
  { key: "faqsPage", kind: "single", label: "FAQs page", group: "Pages", description: "The questions are under Content, FAQs.", view: "/faqs", fields: [seo(), ...hero] },
  {
    key: "resourcesPage",
    kind: "single",
    label: "Resources",
    group: "Pages",
    description: "Free tools and checklists.",
    view: "/resources",
    fields: [seo(), ...hero, { type: "lines", key: "checklist", label: "Audit checklist", help: "One per line." }, cards("keyDates", "Key dates", "month", "Month")],
  },
  legal("Privacy policy", "/privacy-policy", "privacy"),
  legal("Terms and conditions", "/terms-and-conditions", "terms"),
  {
    key: "business",
    kind: "single",
    label: "Business details",
    group: "Business",
    description: "Used in the footer, the contact page and the information Google reads. Anything left empty is hidden.",
    view: "/contact",
    fields: [
      { type: "email", key: "email", label: "Email" },
      { type: "phone", key: "phone", label: "Phone", help: "For example 0400 000 000 or +61 400 000 000." },
      { type: "phone", key: "whatsapp", label: "WhatsApp number", help: "Include the country code, for example +61 400 000 000." },
      text("hours", "Business hours"),
      area("description", "About the business", { required: true, help: "Shown in the footer and read by Google." }),
      text("serviceModel", "Where you work", { required: true }),
      text("legalName", "Registered business name", { help: "For example “Example Pty Ltd”." }),
      text("abn", "ABN"),
      { type: "number", key: "foundingYear", label: "Year the business started" },
      {
        type: "group",
        key: "address",
        label: "Street address",
        help: "Only add an address customers can visit or post to. Fill in all four fields.",
        fields: [text("streetAddress", "Street"), text("addressLocality", "Suburb"), text("addressRegion", "State"), text("postalCode", "Postcode")],
      },
      {
        type: "list",
        key: "social",
        label: "Social media links",
        itemName: "link",
        titleKey: "platform",
        fields: [
          { type: "select", key: "platform", label: "Platform", required: true, options: [...platformOptions, { value: "x", label: "X" }] },
          { type: "url", key: "url", label: "Link", required: true },
        ],
      },
      {
        type: "list",
        key: "team",
        label: "Team members",
        itemName: "person",
        titleKey: "name",
        fields: [
          text("name", "Name", { required: true }),
          text("role", "Role", { required: true }),
          { type: "image", key: "photo", label: "Photo" },
          area("bio", "About them"),
          { type: "url", key: "profileUrl", label: "Profile link", help: "For example their LinkedIn." },
        ],
      },
    ],
  },
];

export const getSection = (key: string) => sections.find((s) => s.key === key);
export const sectionGroups = ["Content", "Pages", "Business"] as const;

/* ---------- Values ---------- */

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

export function blank(field: Field): Json {
  switch (field.type) {
    case "toggle":
      return field.key === "show";
    case "number":
      return null;
    case "paragraphs":
    case "lines":
    case "multi":
    case "list":
      return [];
    case "group":
      return blankItem(field.fields);
    default:
      return "";
  }
}

export function blankItem(fields: Field[]): JsonObject {
  return Object.fromEntries(fields.map((f) => [f.key, blank(f)]));
}

const MAX_TEXT = 20_000;
const MAX_ITEMS = 500;
const cleanText = (v: unknown) => (typeof v === "string" || typeof v === "number" ? String(v) : "").replace(/\r\n?/g, "\n").trim().slice(0, MAX_TEXT);

/**
 * Turns unknown input into the exact shape the schema describes. Unknown keys
 * are dropped; missing keys use `fallback` (built-in text), then a blank value.
 */
export function coerce(field: Field, value: unknown, fallback?: unknown): Json {
  if (value === undefined) {
    if (fallback === undefined) return blank(field);
    value = fallback;
  }
  switch (field.type) {
    case "toggle":
      return value === true;
    case "number": {
      if (value === null || value === "") return null;
      const n = Number(value);
      return Number.isFinite(n) ? n : null;
    }
    case "paragraphs":
    case "lines":
    case "multi":
      return Array.isArray(value) ? value.slice(0, MAX_ITEMS).map(cleanText).filter(Boolean) : [];
    case "group":
      return coerceObject(field.fields, value, fallback);
    case "list": {
      if (!Array.isArray(value)) return [];
      const base = Array.isArray(fallback) ? fallback : [];
      if (field.fixed) return base.map((b, i) => coerceObject(field.fields, value[i], b));
      return value.slice(0, MAX_ITEMS).map((item) => coerceObject(field.fields, item));
    }
    default:
      return cleanText(value);
  }
}

export function coerceObject(fields: Field[], value: unknown, fallback?: unknown): JsonObject {
  const v = isObject(value) ? value : {};
  const f = isObject(fallback) ? fallback : {};
  return Object.fromEntries(fields.map((field) => [field.key, coerce(field, v[field.key], f[field.key])]));
}

export function coerceSection(section: Section, value: unknown, fallback: unknown): Json {
  if (section.kind === "single") return coerceObject(section.fields, value, fallback);
  return Array.isArray(value) ? value.slice(0, MAX_ITEMS).map((item) => coerceObject(section.fields, item)) : [];
}

export type FieldError = { path: string; label: string; message: string };

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** Images that ship with the site, in /public/images. */
const BUILT_IN_IMAGE = /^\/images\/([a-z0-9][a-z0-9-]*\/)*[a-z0-9][a-z0-9-]*\.(webp|jpg|png|gif)$/;
export const MEDIA_PATH = /^\/media\/[a-z0-9][a-z0-9-]*\.(webp|jpg|png|gif)$/;

function isHttpUrl(value: string) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function validateFields(fields: Field[], value: JsonObject, path: string, errors: FieldError[]) {
  for (const field of fields) {
    const v = value[field.key];
    const at = path ? `${path}.${field.key}` : field.key;
    const fail = (message: string) => errors.push({ path: at, label: field.label, message });

    if (field.type === "group") {
      validateFields(field.fields, v as JsonObject, at, errors);
      continue;
    }
    if (field.type === "list") {
      (v as JsonObject[]).forEach((item, i) => validateFields(field.fields, item, `${at}.${i}`, errors));
      continue;
    }
    if (field.required && (v === "" || v === null)) {
      fail("Please fill this in.");
      continue;
    }
    if (v === "" || v === null) continue;

    if (field.type === "slug" && !SLUG.test(v as string)) fail("Use small letters, numbers and hyphens only.");
    if (field.type === "date" && (!DATE.test(v as string) || Number.isNaN(Date.parse(v as string)))) fail("Choose a valid date.");
    if (field.type === "number" && ((v as number) < 0 || (v as number) > 10_000_000)) fail("Enter a number of 0 or more.");
    if (field.type === "email" && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v as string)) fail("Enter a valid email address.");
    if (field.type === "phone" && !/^\+?[\d\s()-]{8,22}$/.test(v as string)) fail("Enter a valid phone number.");
    if (field.type === "url" && !isHttpUrl(v as string)) fail("Enter a full link that starts with https://");
    if (field.type === "image" && !MEDIA_PATH.test(v as string) && !BUILT_IN_IMAGE.test(v as string)) fail("Upload the image again.");
    if (field.type === "select" && Array.isArray(field.options) && !field.options.some((o) => o.value === v)) fail("Choose one of the options.");
  }
}

/** Expects a value that has been through `coerceSection`. */
export function validateSection(section: Section, value: Json): FieldError[] {
  const errors: FieldError[] = [];
  if (section.kind === "single") {
    validateFields(section.fields, value as JsonObject, "", errors);
    return errors;
  }
  const items = value as JsonObject[];
  items.forEach((item, i) => validateFields(section.fields, item, String(i), errors));
  if (section.fields.some((f) => f.type === "slug")) {
    const seen = new Set<string>();
    items.forEach((item, i) => {
      const s = item.slug as string;
      if (s && seen.has(s)) errors.push({ path: `${i}.slug`, label: "Page address", message: "Another item already uses this address." });
      seen.add(s);
    });
  }
  const visible = items.filter((i) => i.draft !== true).length;
  if (section.min && visible < section.min) {
    errors.push({ path: "", label: section.label, message: `Keep at least ${section.min} visible ${section.itemName} on the website.` });
  }
  return errors;
}
