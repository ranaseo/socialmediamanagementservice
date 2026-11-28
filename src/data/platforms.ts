import type { PlatformKey } from "@/components/ui/platform-paths";

export const platforms: { key: PlatformKey; name: string; text: string; bestFor: string; service: string }[] = [
  { key: "facebook", name: "Facebook", text: "Community, local discovery, events and Messenger enquiries.", bestFor: "Local services, events, audiences over 35", service: "facebook-management" },
  { key: "instagram", name: "Instagram", text: "Reels, carousels and stories for visual brands.", bestFor: "Hospitality, beauty, retail, lifestyle", service: "instagram-management" },
  { key: "linkedin", name: "LinkedIn", text: "Credibility and business development with decision-makers.", bestFor: "B2B, professional services, recruitment", service: "linkedin-management" },
  { key: "tiktok", name: "TikTok", text: "Native short-form video that reaches new audiences fast.", bestFor: "Consumer brands, younger audiences", service: "tiktok-management" },
  { key: "pinterest", name: "Pinterest", text: "Visual search that keeps sending planners to your site.", bestFor: "Home, food, fashion, weddings", service: "pinterest-management" },
  { key: "youtube", name: "YouTube", text: "Searchable video that explains, demonstrates and teaches.", bestFor: "Education, trades, product demos", service: "youtube-management" },
];
