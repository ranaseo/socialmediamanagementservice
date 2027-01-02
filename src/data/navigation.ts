import type { Industry, Service } from "@/types";

export type NavLink = { label: string; href: string; description?: string };

export type NavItem = { label: string; href: string; children?: NavLink[] };

export const primaryNav = (services: Service[], industries: Industry[]): NavItem[] => [
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.shortName, href: `/services/${s.slug}`, description: s.summary })),
  },
  {
    label: "Industries",
    href: "/industries",
    children: industries.map((i) => ({ label: i.shortName, href: `/industries/${i.slug}`, description: i.summary })),
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

/** Bottom quick menu. The contact button sits between the second and third item. */
export const floatingNav = [
  { label: "Projects", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
] as const;

export const moreNav: NavLink[] = [
  { label: "Industries", href: "/industries" },
  { label: "Our process", href: "/process" },
  { label: "About us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "FAQs", href: "/faqs" },
];

export const footerNav = {
  company: [
    { label: "About us", href: "/about" },
    { label: "Our process", href: "/process" },
    { label: "Pricing & packages", href: "/pricing" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Blog", href: "/blog" },
    { label: "Resources", href: "/resources" },
    { label: "FAQs", href: "/faqs" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};
