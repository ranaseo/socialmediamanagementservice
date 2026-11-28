import type { CaseStudy } from "@/types";

/**
 * Case studies.
 *
 * The entries below are SAMPLE PLACEHOLDERS that show the structure of a case
 * study. They are labelled as samples on the website and the portfolio page is
 * set to noindex while only samples exist. Replace them with real client work
 * (with permission) and set `isSample: false`.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "sample-local-cafe",
    isSample: true,
    client: "Sample: Local café",
    industry: "Restaurants & Cafés",
    overview: "Placeholder structure for a hospitality case study. Replace with a real client overview.",
    objectives: ["Example objective: increase weekday bookings", "Example objective: promote a new seasonal menu"],
    challenges: ["Example challenge: no time to post during service", "Example challenge: inconsistent visual style"],
    strategy: ["Example: weekly shot list for staff", "Example: Instagram Reels and stories focus"],
    execution: ["Example: 4 Reels and 8 stories a week", "Example: menu launch carousel series"],
    campaign: "Example campaign: winter menu launch over four weeks.",
    results: ["Add verified results here, with the reporting period and data source."],
  },
  {
    slug: "sample-online-store",
    isSample: true,
    client: "Sample: Australian online store",
    industry: "eCommerce",
    overview: "Placeholder structure for an eCommerce case study. Replace with a real client overview.",
    objectives: ["Example objective: improve return on ad spend", "Example objective: build a library of user-generated content"],
    challenges: ["Example challenge: rising ad costs", "Example challenge: limited product video"],
    strategy: ["Example: creator content programme", "Example: catalogue ads with retargeting"],
    execution: ["Example: monthly creator briefs", "Example: weekly creative testing"],
    campaign: "Example campaign: end of financial year sale.",
    results: ["Add verified results here, with the reporting period and data source."],
  },
  {
    slug: "sample-accounting-firm",
    isSample: true,
    client: "Sample: Accounting firm",
    industry: "Professional Services",
    overview: "Placeholder structure for a B2B case study. Replace with a real client overview.",
    objectives: ["Example objective: raise partner profiles on LinkedIn", "Example objective: support referral relationships"],
    challenges: ["Example challenge: partners short on time", "Example challenge: technical topics"],
    strategy: ["Example: monthly interview-based content", "Example: tax-time explainer series"],
    execution: ["Example: 3 company posts and 2 partner posts a week", "Example: EOFY carousel series"],
    campaign: "Example campaign: tax time explainer series.",
    results: ["Add verified results here, with the reporting period and data source."],
  },
];

export const hasRealCaseStudies = caseStudies.some((c) => !c.isSample);
