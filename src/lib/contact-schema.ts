/** Shared contact form definition and validation (used by client and server). */

export const serviceOptions = [
  "Social media management",
  "Social media marketing",
  "Platform management (Facebook, Instagram, LinkedIn, TikTok, Pinterest, YouTube)",
  "Content creation",
  "Strategy & consulting",
  "Social media advertising",
  "Community management",
  "Reporting & analytics",
  "Not sure yet",
] as const;

export const budgetOptions = [
  "Under $1,000 per month",
  "$1,000 to $2,500 per month",
  "$2,500 to $5,000 per month",
  "$5,000+ per month",
  "Not sure yet",
] as const;

export type ContactPayload = {
  fullName: string;
  businessName?: string;
  email: string;
  phone?: string;
  website?: string;
  services: string[];
  budget?: string;
  message: string;
  packageInterest?: string;
  /** Honeypot: must stay empty. */
  company_url?: string;
  /** Milliseconds since the form was rendered. */
  elapsedMs?: number;
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{8,20}$/;

export function validateContact(input: Partial<ContactPayload>): { ok: true; data: ContactPayload } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  const fullName = str(input.fullName, 120);
  const email = str(input.email, 200);
  const message = str(input.message, 5000);
  const phone = str(input.phone, 30);
  let website = str(input.website, 300);

  if (fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number, or leave it blank.";
  if (website) {
    if (!/^https?:\/\//i.test(website)) website = `https://${website}`;
    try {
      new URL(website);
    } catch {
      errors.website = "Please enter a valid website address, or leave it blank.";
    }
  }
  if (message.length < 10) errors.message = "Please tell us a little about your business and goals (at least 10 characters).";

  const services = Array.isArray(input.services)
    ? input.services.filter((s): s is string => typeof s === "string" && (serviceOptions as readonly string[]).includes(s))
    : [];
  if (services.length === 0) errors.services = "Please choose at least one service, or select “Not sure yet”.";

  const budget = str(input.budget, 60);

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      fullName,
      businessName: str(input.businessName, 160) || undefined,
      email,
      phone: phone || undefined,
      website: website || undefined,
      services,
      budget: (budgetOptions as readonly string[]).includes(budget) ? budget : undefined,
      message,
      packageInterest: str(input.packageInterest, 30) || undefined,
    },
  };
}
