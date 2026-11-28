import type { PricingTier } from "@/types";

/**
 * Pricing tiers. Set `priceMonthly` to a verified AUD amount (excluding GST)
 * to display it. While `null`, the card shows "Price on enquiry".
 */
export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    priceMonthly: null,
    bestFor: "Small businesses building a consistent presence",
    description: "A steady, professional presence on one or two platforms.",
    features: [
      "Monthly content planning",
      "Creative designs for 1–2 platforms",
      "Captions in Australian English",
      "Scheduling and publishing",
      "Profile optimisation at onboarding",
      "Monthly summary report",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    priceMonthly: null,
    highlighted: true,
    bestFor: "Businesses ready to grow engagement and enquiries",
    description: "More content, short-form video and active community management.",
    features: [
      "Everything in Starter",
      "Up to 3 platforms",
      "Short-form video (Reels, TikTok or Shorts)",
      "Community management on agreed days",
      "Monthly report with recommendations",
      "Quarterly strategy session",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    priceMonthly: null,
    bestFor: "Established brands and multi-platform campaigns",
    description: "Full-service social media with campaigns and advertising support.",
    features: [
      "Everything in Growth",
      "Up to 5 platforms",
      "Campaign planning and creative",
      "Social media advertising management (ad spend separate)",
      "Extended community management",
      "Monthly strategy session and detailed analytics",
    ],
  },
];

export const pricingNotes = [
  "All prices are in Australian dollars. Prices exclude GST unless stated.",
  "Advertising spend is paid directly to the platform and is not included in management fees.",
  "Every package is tailored after a free consultation. We do not lock you into long contracts without discussing it first.",
  "We do not guarantee followers, reach, rankings or sales. We commit to the agreed scope, quality and transparent reporting.",
];
