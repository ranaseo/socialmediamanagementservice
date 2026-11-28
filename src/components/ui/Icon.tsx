import {
  BarChart3,
  Briefcase,
  Compass,
  GraduationCap,
  HeartPulse,
  Home,
  LayoutDashboard,
  Megaphone,
  MessagesSquare,
  PenTool,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Target,
  UserCog,
  Utensils,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types";
import { PlatformIcon } from "./PlatformIcon";

const lucideMap: Partial<Record<IconName, LucideIcon>> = {
  "layout-dashboard": LayoutDashboard,
  megaphone: Megaphone,
  "pen-tool": PenTool,
  compass: Compass,
  target: Target,
  "user-cog": UserCog,
  "messages-square": MessagesSquare,
  "bar-chart-3": BarChart3,
  store: Store,
  "shopping-bag": ShoppingBag,
  utensils: Utensils,
  home: Home,
  "heart-pulse": HeartPulse,
  sparkles: Sparkles,
  briefcase: Briefcase,
  "shopping-cart": ShoppingCart,
  "graduation-cap": GraduationCap,
  wrench: Wrench,
};

const platformIcons = ["facebook", "instagram", "linkedin", "tiktok", "pinterest", "youtube"] as const;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  if ((platformIcons as readonly string[]).includes(name)) {
    return <PlatformIcon platform={name as (typeof platformIcons)[number]} className={className} />;
  }
  const Cmp = lucideMap[name] ?? Sparkles;
  return <Cmp className={className} aria-hidden="true" strokeWidth={1.75} />;
}
