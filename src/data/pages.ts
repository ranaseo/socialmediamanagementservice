import type { ContentBlock } from "@/types";
import { processSteps } from "./process";

/** Default copy for the main pages. Edits made in /admin override these values. */

export const aboutDefaults = {
  seo: {
    title: "About Us | Australian Social Media Management Agency",
    description: "We are an Australian social media management agency working remotely with businesses in every state. See how we work and what we stand for.",
  },
  eyebrow: "About us",
  title: "We help Australian businesses show up on social media, consistently and credibly",
  intro:
    "Social Media Management Service is an Australian social media management agency. We plan, create, publish and report on social media content for small businesses, eCommerce brands and professional service providers, working remotely with clients across Australia.",
  whyTitle: "Social media should support your business, not consume it.",
  story: [
    "Most business owners we speak with are not short of ideas. They are short of time, structure and confidence that their effort is paying off. Social media becomes a chore that gets done in bursts, then forgotten during busy weeks.",
    "We built Social Media Management Service to fix that. We give businesses a clear plan, professional content and a team that turns up every month, with reporting that shows what is working and what we will change next.",
    "Our approach is deliberately practical. We would rather manage two platforms well than six poorly, and we would rather tell you something is not worth doing than take your money for it.",
  ],
  valuesTitle: "Our principles",
  values: [
    { title: "Strategy before posting", text: "Every post should have a reason to exist. We plan around your goals, not the latest gimmick." },
    { title: "Plain, honest language", text: "Australians can smell hype. We write clearly, report truthfully and never promise what we cannot control." },
    { title: "Real businesses, real content", text: "The best content shows your people, your work and your customers. We help you capture it." },
    { title: "Australian context", text: "Australian spelling, seasons, holidays, consumer law and buying habits are built into everything we do." },
  ],
  teamTitle: "The people behind your social media",
  teamText:
    "Our team combines social media strategy, content design, video editing, copywriting and paid advertising. Team profiles with names, roles and backgrounds will be published here.",
  areasTitle: "Remote social media management, Australia-wide",
  areasText:
    "We work online with businesses in every state and territory. Strategy sessions happen by video call, approvals happen in shared tools and reports arrive in your inbox, so location is never a barrier.",
  areas: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Canberra", "Hobart", "Darwin", "Gold Coast", "Newcastle", "Sunshine Coast", "Regional Australia"],
  cta: { title: "Let’s see if we’re a good fit.", text: "Book a free, no-obligation consultation. We will review your current social media and share practical next steps." },
};

export const contactDefaults = {
  seo: {
    title: "Contact Us | Book a Free Social Media Consultation",
    description: "Unsure where to start? Book a free social media consultation. Tell us your goals and we will recommend practical next steps, no obligation.",
  },
  eyebrow: "Free consultation",
  title: "Let’s talk about your social media.",
  intro:
    "Tell us about your business, your goals and what is not working right now. We will review your current social media and recommend practical next steps, with no obligation.",
  stepsTitle: "What happens next",
  steps: ["We read your enquiry and look at your current accounts.", "We book a short video call at a time that suits you.", "You receive a recommended scope and a clear quote."],
  formTitle: "Request your free consultation",
};

export const pricingPageDefaults = {
  seo: {
    title: "Social Media Marketing Packages & Pricing | Australia",
    description: "Not sure what you need? Compare our social media marketing packages, Starter, Growth and Premium, and see what each one includes.",
  },
  eyebrow: "Pricing & packages",
  title: "Social media management packages for Australian businesses",
  intro:
    "Our packages are Starter, Growth and Premium. Each one is tailored after a free consultation based on your platforms, content needs and goals. Prices are in AUD, advertising spend is separate and we never guarantee followers or sales.",
  customTitle: "Need something different?",
  customText: "We build custom scopes for multi-location businesses, campaigns and in-house team support.",
  addOnsTitle: "Optional add-ons",
  addOns: [
    { title: "Social media advertising management", text: "Campaign setup, creative and optimisation. Ad spend paid directly to platforms." },
    { title: "Additional platforms", text: "Extend any package to Pinterest, YouTube or another platform." },
    { title: "Content shoot coordination", text: "Professional photography or video with Australian creators." },
    { title: "Strategy workshop", text: "A one-off strategy and training session for in-house teams." },
    { title: "Extended community management", text: "Weekend or extended-hours coverage for launches and busy seasons." },
    { title: "Reporting only", text: "Independent analytics and recommendations for in-house teams." },
  ],
  faqTitle: "Pricing FAQs",
  faqs: [
    {
      question: "How much does social media management cost?",
      answer:
        "The cost depends on the number of platforms, the amount and type of content (video costs more than graphics), community management coverage, advertising management and reporting depth. We provide a tailored quote after a free consultation, so you only pay for what you need.",
    },
    { question: "Is advertising spend included?", answer: "No. Ad spend is paid directly to Meta, TikTok, LinkedIn or Pinterest, so you keep full control and visibility. Our management fee covers the work." },
    { question: "Can I change packages later?", answer: "Yes. Many clients start with Starter or Growth and adjust as they see what works. Changes usually take effect from the next monthly cycle." },
    { question: "Are there setup fees?", answer: "Some engagements include a one-off onboarding fee for audits, strategy and profile optimisation. Any setup fee is shown clearly in your proposal." },
  ],
  cta: { title: "Get a quote that fits your business.", text: "Ready to build a stronger social media presence? Let’s discuss a strategy that supports your business goals." },
};

export const processPageDefaults = {
  seo: {
    title: "Our Social Media Management Process",
    description: "Wondering what happens after you sign up? See our social media management process in six steps, from discovery call to monthly report.",
  },
  eyebrow: "Our process",
  title: "A clear, repeatable process for social media that works",
  intro:
    "Our social media management process has six stages: discovery, audience research, strategy, content creation, publishing and management, then reporting and optimisation. The last four repeat every month, so your social media keeps improving.",
  steps: processSteps.map((s) => ({ title: s.title as string, text: s.text as string, detail: [...s.detail] as string[] })),
  onboardingTitle: "Your first month with us",
  onboardingText: "Typical onboarding takes around four weeks from consultation to your first published content.",
  onboarding: [
    { title: "Week 1", text: "Consultation, goals, access setup and account audit." },
    { title: "Week 2", text: "Audience research, strategy and first content plan for approval." },
    { title: "Week 3", text: "First month of content produced and reviewed by you." },
    { title: "Week 4", text: "Publishing begins; monitoring and community management start." },
  ],
  faqTitle: "Process FAQs",
  faqs: [
    { question: "How involved do I need to be?", answer: "Expect a one-hour kickoff, then about 30 minutes a month to approve the plan and content. Sharing photos and videos from your business helps a lot." },
    { question: "How do approvals work?", answer: "We share the monthly plan and finished content in a shared folder or approval tool. You can approve, comment or request changes before anything is scheduled." },
    { question: "What tools do you use?", answer: "We typically use Meta Business Suite, native platform schedulers, Canva or Adobe for design and Google Analytics 4 for reporting. We adapt to tools you already use where practical." },
  ],
};

export const servicesPageDefaults = {
  seo: {
    title: "Social Media Services for Australian Businesses",
    description: "Choose the social media services you need: management, content creation, advertising, strategy and reporting for Australian businesses.",
  },
  eyebrow: "Services",
  title: "Social media services built around your business goals",
  intro:
    "Choose complete social media management, a single platform, or specialist support such as content creation, advertising or reporting. Every service is delivered remotely for businesses across Australia.",
  cta: { title: "Not sure which service you need?", text: "Tell us what you want social media to achieve. We will recommend the simplest scope that gets you there." },
};

export const industriesPageDefaults = {
  seo: {
    title: "Social Media Management by Industry",
    description: "A café and an accounting firm need different content. See how we tailor social media management to 10 Australian industries.",
  },
  eyebrow: "Industries we serve",
  title: "Social media management tailored to your industry",
  intro: "Customers, platforms, regulations and content all differ by industry. Our industry pages explain how we adapt strategy and content for each sector we work with.",
  otherTitle: "Don’t see your industry?",
  otherText:
    "We work with many other Australian businesses, from not-for-profits to manufacturers. The fundamentals of good social media apply everywhere: know your audience, show real proof and stay consistent. Tell us about your business and we will tell you honestly whether we are a good fit.",
};

export const blogPageDefaults = {
  seo: {
    title: "Social Media Blog for Australian Businesses",
    description: "Practical guides on social media management, content, pricing and strategy, written for Australian business owners and marketers.",
  },
  eyebrow: "Blog",
  title: "Social media insights for Australian businesses",
  intro: "Practical, honest guides on managing and marketing your business on social media. No hype, no hacks, just what works.",
};

export const portfolioPageDefaults = {
  seo: {
    title: "Portfolio & Case Studies",
    description: "Social media management case studies: client objectives, challenges, strategy, execution and verified results.",
  },
  eyebrow: "Portfolio",
  title: "Case studies and client work",
  intro: "Real client projects, published with permission, showing what we did and what changed.",
};

export const faqsPageDefaults = {
  seo: {
    title: "Social Media Management FAQs",
    description: "What does social media management include, what does it cost and which platforms suit you? Clear answers for Australian businesses.",
  },
  eyebrow: "FAQs",
  title: "Frequently asked questions about social media management",
  intro: "Clear answers to the questions Australian businesses ask most. Can’t find what you need? Ask us directly.",
};

export const resourcesPageDefaults = {
  seo: {
    title: "Free Social Media Resources for Business",
    description: "Free social media resources for Australian businesses: a profile audit checklist, content planner, platform picker and key dates.",
  },
  eyebrow: "Resources",
  title: "Free social media resources for Australian businesses",
  intro: "Practical tools you can use today, whether you manage social media yourself or work with an agency.",
  checklist: [
    "Profile photo is your logo or a clear photo of you, sized correctly for each platform",
    "Business name is consistent with your website and Google Business Profile",
    "Bio explains what you do, who you help and where, in one or two lines",
    "Contact buttons, booking links and website link work and are up to date",
    "Business hours and service areas are correct",
    "Highlights or featured sections show your services, reviews shared with permission and FAQs",
    "Your last post is less than two weeks old",
    "Two-factor authentication is on, and only current team members have admin access",
  ],
  keyDates: [
    { title: "January", text: "New Year, Australia Day long weekend, back to school" },
    { title: "February", text: "Valentine’s Day, school term starts" },
    { title: "March–April", text: "Easter, ANZAC Day, autumn school holidays" },
    { title: "May", text: "Mother’s Day, EOFY planning begins" },
    { title: "June", text: "End of Financial Year sales and tax-time content" },
    { title: "July", text: "New financial year, winter school holidays" },
    { title: "September", text: "Father’s Day, spring school holidays" },
    { title: "November", text: "Click Frenzy, Black Friday, Cyber Monday" },
    { title: "December", text: "Christmas trading, Boxing Day, summer holidays" },
  ],
};

/** {{business}}, {{email}}, {{abn}} and {{website}} are filled in from the business details. */
export type LegalContent = {
  seo: { title: string; description: string };
  title: string;
  updated: string;
  showNotice: boolean;
  intro: string[];
  sections: ContentBlock[];
};

export const privacyDefaults: LegalContent = {
  seo: {
    title: "Privacy Policy",
    description: "How Social Media Management Service collects, uses, stores and protects personal information under the Australian Privacy Principles.",
  },
  title: "Privacy Policy",
  updated: "2026-11-28",
  showNotice: true,
  intro: [
    "{{business}} (“we”, “us”) respects your privacy. This policy explains how we handle personal information in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs), where they apply to us.",
  ],
  sections: [
    {
      heading: "Information we collect",
      body: [],
      list: [
        "Details you provide through our contact forms: name, business name, email, phone, website, services of interest, budget range and your message.",
        "Information you share during consultations or while we provide services, including access to your social media accounts.",
        "With your consent, website usage data collected through analytics and advertising cookies.",
      ],
    },
    {
      heading: "How we use your information",
      body: [],
      list: [
        "To respond to enquiries and provide quotes.",
        "To deliver, manage and improve our services.",
        "To send service-related communications. We only send marketing emails with your consent, and you can unsubscribe at any time in line with the Spam Act 2003.",
        "To understand how our website is used, if you have consented to analytics cookies.",
      ],
    },
    {
      heading: "Cookies and tracking",
      body: [
        "Optional analytics (such as Google Analytics 4 or Google Tag Manager) and advertising technologies (such as Meta Pixel) only load after you opt in through our cookie banner. You can change your choice at any time using the “Cookie settings” link in the footer.",
      ],
    },
    {
      heading: "Disclosure",
      body: [
        "We may share information with trusted service providers who help us operate, such as email delivery, hosting, analytics and project management tools. Some providers may store data outside Australia, including in the United States. We take reasonable steps to ensure they handle information consistently with the APPs. We do not sell personal information.",
      ],
    },
    {
      heading: "Security and retention",
      body: [
        "We take reasonable steps to protect personal information from misuse, interference, loss and unauthorised access. We keep information only as long as needed for the purposes described or as required by law.",
      ],
    },
    {
      heading: "Access, correction and complaints",
      body: [
        "You can ask to access or correct the personal information we hold about you, or make a privacy complaint, by contacting us at {{email}}. We aim to respond within 30 days. If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au.",
      ],
    },
    { heading: "Changes", body: ["We may update this policy from time to time. The latest version will always be available on this page."] },
  ],
};

export const termsDefaults: LegalContent = {
  seo: {
    title: "Terms & Conditions",
    description: "Terms and conditions for using the Social Media Management Service website and engaging our social media services.",
  },
  title: "Terms & Conditions",
  updated: "2026-11-28",
  showNotice: true,
  intro: [
    "These terms apply to your use of {{website}} (the “website”), operated by {{business}} {{abn}}. Separate written proposals or service agreements govern paid services and take precedence over these terms for those services.",
  ],
  sections: [
    {
      heading: "Use of the website",
      body: ["You agree to use the website lawfully and not to interfere with its operation or security. Content on the website is general information only and is not professional advice for your specific circumstances."],
    },
    {
      heading: "Services and results",
      body: [
        "Social media results depend on many factors outside our control, including platform algorithms, market conditions and your products or services. We do not guarantee specific outcomes such as followers, reach, engagement, rankings, leads or sales. Nothing in these terms excludes rights you may have under the Australian Consumer Law.",
      ],
    },
    {
      heading: "Pricing",
      body: ["Prices shown on the website are in Australian dollars and exclude GST unless stated. Final pricing is confirmed in a written proposal. Advertising spend is paid directly to advertising platforms."],
    },
    {
      heading: "Intellectual property",
      body: ["The website content, design and branding belong to us or our licensors. Ownership of content created for clients is set out in each service agreement."],
    },
    {
      heading: "Third-party platforms",
      body: ["Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube are trademarks of their respective owners. We are not affiliated with or endorsed by these platforms."],
    },
    {
      heading: "Liability",
      body: ["To the extent permitted by law, we are not liable for indirect or consequential loss arising from use of the website. Where liability cannot be excluded, it is limited to the extent permitted under the Australian Consumer Law."],
    },
    { heading: "Governing law", body: ["These terms are governed by the laws of [State or Territory], Australia."] },
  ],
};
