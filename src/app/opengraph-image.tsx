import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { OgCard } from "@/components/seo/OgCard";

export const alt = `${siteConfig.name}: social media management for Australian businesses`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgCard title="Social media management services for Australian businesses" kicker="Strategy · Content · Publishing · Reporting" />, size);
}
