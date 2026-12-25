import { homeFaqs } from "./faqs";

/** Default homepage copy. Edits made in /admin override these values. */
export const homeDefaults = {
  seo: {
    title: "Social Media Management Service for Australian Businesses",
    description:
      "No time to post? Our social media management service plans, creates and publishes for Australian businesses, then reports in plain English.",
  },
  hero: {
    eyebrow: "Australian social media management agency",
    title: "Social media management service for Australian businesses",
    text: "Our team plans your month, makes the posts, publishes them once you approve, replies to your customers and tells you in plain English what worked.",
    primaryButton: "Get a free consultation",
    secondaryButton: "See pricing",
  },
  whatIs: {
    show: true,
    eyebrow: "The short answer",
    title: "What is a social media management service?",
    answer:
      "A social media management service is a done-for-you arrangement where a specialist team runs your business’s social media. It covers strategy, monthly content planning, design and video, captions, publishing, replying to your audience and reporting on results, so your pages stay active and useful without taking over your week.",
    text: "It differs from a one-off social media audit or a single campaign because it is ongoing. The same team learns your customers, your offers and your tone over time, and each month’s plan is shaped by what the last month’s numbers showed.",
    includedTitle: "What our social media management service includes",
    included: [
      { title: "Strategy", text: "Who you are trying to reach, which platforms matter for them and what success should look like after three, six and twelve months." },
      { title: "Monthly content plan", text: "A calendar of topics, formats and dates, built around your offers, seasons and local events. You approve it before anything is made." },
      { title: "Content creation", text: "Branded graphics, carousels, short videos and captions written in Australian English, using your own photos wherever possible." },
      { title: "Publishing", text: "Posts scheduled for the times your audience is active, with platform-specific sizes, hashtags and alt text handled for you." },
      { title: "Community management", text: "Comments and messages answered in your voice within agreed hours, with sales enquiries passed straight to you." },
      { title: "Reporting", text: "A short monthly report explaining what worked, what did not and what changes next month, tied to enquiries and sales signals." },
    ],
    suitsTitle: "Who it suits",
    suitsText:
      "Owners and small marketing teams who know social media brings in customers but cannot post consistently, and businesses that have outgrown ad hoc posting by staff.",
    notTitle: "What it is not",
    notText:
      "It is not buying followers, posting stock images on autopilot or a promise of overnight results. Good management is steady work that compounds.",
  },
  services: {
    show: true,
    eyebrow: "Services",
    title: "Social media management services built around your audience",
    intro: "Choose our complete social media management service or just the parts you need. Every engagement starts with a strategy and ends with a clear report.",
    cards: [
      { service: "social-media-content-creation", title: "Content Creation", points: ["Branded graphics and carousels", "Reels, TikToks and Shorts edited", "Captions in Australian English", "Photo editing and templates"] },
      { service: "social-media-management", title: "Social Media Management", points: ["Monthly content plan you approve", "Scheduling and publishing", "Comments and messages handled", "Plain-English monthly report"] },
      { service: "social-media-advertising", title: "Paid Advertising", points: ["Meta, TikTok, LinkedIn and Pinterest ads", "Pixel and conversion tracking", "Creative and audience testing", "Cost per lead or sale reporting"] },
    ],
  },
  platforms: {
    show: true,
    eyebrow: "Platforms",
    title: "We work across all major social platforms",
    intro: "Every platform has its own audience, formats and etiquette. We recommend where to focus, then adapt content to suit each one.",
    askTitle: "Not sure where your customers are?",
    askText: "We’ll recommend the one or two platforms worth your time, and tell you which to skip.",
  },
  mission: {
    show: true,
    eyebrow: "Our mission",
    title: "Turning attention into measurable growth",
    intro: "We help Australian businesses turn scrolling into enquiries, with consistent content, honest reporting and strategy that adapts to what the data shows.",
  },
  portfolio: {
    show: true,
    eyebrow: "Portfolio & case studies",
    title: "Case studies",
    intro: "Every case study covers the objective, challenge, strategy, execution and verified results. Real client stories will be published here with permission.",
  },
  process: {
    show: true,
    eyebrow: "Our process",
    title: "How our social media management service works",
    intro: "Six clear steps from the first call to your first monthly report.",
  },
  why: {
    show: true,
    eyebrow: "Why choose our services",
    title: "Why businesses choose our social media management service",
    intro: "Posting is the visible part. The value comes from the thinking behind it: who you are talking to, what they need to hear and how each post moves them closer to choosing you.",
    benefits: [
      { title: "Tailored marketing strategies", text: "Plans built around your goals, customers and capacity, not a template." },
      { title: "Consistent content creation", text: "A reliable monthly rhythm of graphics, video and captions." },
      { title: "Professional brand presentation", text: "Profiles and posts that look as good as the service you deliver." },
      { title: "Audience engagement", text: "Replies, conversations and community building that earn trust." },
      { title: "Strategic campaign planning", text: "Launches, offers and key dates mapped out ahead of time." },
      { title: "Performance monitoring", text: "We watch what is working and adjust before small issues grow." },
      { title: "Transparent reporting", text: "Monthly reports in plain English, including what did not work." },
    ],
  },
  comparison: {
    show: true,
    eyebrow: "Why us",
    title: "A social media management service without the usual agency habits",
    badTitle: "What to watch out for",
    goodTitle: "How we work",
    rows: [
      { bad: "Generic templates reused across clients", good: "Content planned around your goals and customers" },
      { bad: "Vanity metrics like follower counts", good: "Reports focused on enquiries and sales signals" },
      { bad: "Promises of viral growth or guaranteed results", good: "Clear scope and honest expectations, no guarantees" },
      { bad: "Accounts and ad data owned by the agency", good: "You own every account, asset and ad account" },
      { bad: "Long lock-in contracts in the fine print", good: "Terms discussed openly before you sign" },
      { bad: "Posting without approval", good: "Nothing goes live until you approve it" },
    ],
  },
  industries: {
    show: true,
    eyebrow: "Industries we support",
    title: "Social media management for your industry",
    intro: "The right content for a café is very different from the right content for an accounting firm. We tailor strategy, tone and compliance to your sector.",
  },
  pricing: {
    show: true,
    eyebrow: "Pricing",
    title: "Social media management service pricing",
    intro: "Three starting points, each tailored after a free consultation. Ad spend is always separate and paid directly to the platforms.",
    customTitle: "Custom plan",
    customText: "Multi-location businesses, campaigns or support for an in-house team. We will scope it with you.",
  },
  commitments: {
    show: true,
    eyebrow: "Our commitments",
    title: "Standards you can hold us to",
    intro: "We only publish genuine testimonials with written permission. Until then, these are the standards every client can hold us to.",
    items: [
      { title: "You approve before we publish", text: "Nothing goes live on your accounts without your sign-off on the plan and content." },
      { title: "You own everything", text: "Your accounts, content and ad data stay with your business. We use partner access, not your passwords." },
      { title: "Honest reporting", text: "We report what worked and what did not, with recommendations you can act on." },
      { title: "No guaranteed-results gimmicks", text: "We never promise followers, rankings or sales. We commit to the work and its quality." },
    ],
  },
  faq: {
    show: true,
    eyebrow: "FAQs",
    title: "Social media management service FAQs",
    helpTitle: "Still have questions?",
    helpText: "Ask us anything about scope, platforms or pricing, and a person from our team will reply.",
    faqs: homeFaqs,
  },
  blog: { show: true, eyebrow: "Blog", title: "More articles to explore" },
  finalCta: {
    show: true,
    eyebrow: "Get started",
    title: "Your next stage of growth starts here",
    text: "A free, no-obligation call. We’ll look at your accounts, ask about your goals and tell you honestly whether we’re a good fit.",
  },
};

export type HomeContent = typeof homeDefaults;
