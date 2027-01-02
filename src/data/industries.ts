import type { Industry } from "@/types";

export const industries: Industry[] = [
  {
    slug: "small-business",
    name: "Social Media Management for Small Businesses",
    shortName: "Small Businesses",
    icon: "store",
    summary: "Affordable, structured social media for owners who wear every hat.",
    h1: "Social Media Management for Small Business Owners in Australia",
    answer:
      "Social media management for small businesses is a done-for-you service that plans, creates and publishes content on a small number of well-chosen platforms, so owners stay visible and credible online without spending their evenings writing posts.",
    intro: [
      "Australian small businesses make up the vast majority of businesses in the country, and most owners are already stretched across sales, staff, suppliers and paperwork. Social media often slips to the bottom of the list, even though customers check it before they buy.",
      "Our small business approach is deliberately lean: fewer platforms, a simple monthly rhythm and content that reflects the real people behind the business.",
    ],
    challenges: [
      { title: "Limited time", text: "Posting gets pushed aside during busy weeks, then the page goes quiet for months." },
      { title: "Tight budgets", text: "Every marketing dollar must earn its place, so wasted effort hurts." },
      { title: "Knowing what to post", text: "Owners know their business, but not always what makes good content." },
      { title: "Doing it all alone", text: "No in-house marketer to plan, design, write and report." },
    ],
    approach: [
      {
        heading: "Start small, stay consistent",
        body: [
          "We usually recommend one or two platforms to start, often Facebook and Instagram for local businesses, or LinkedIn for B2B. A consistent presence on the right platforms is worth more than a scattered one everywhere.",
        ],
      },
      {
        heading: "Use what makes you different",
        body: [
          "Small businesses have an advantage big brands cannot buy: real faces, local knowledge and personal service. We build content around your story, your team, your customers and your community.",
        ],
        list: [
          "Meet-the-owner and behind-the-scenes posts",
          "Customer questions answered in short videos",
          "Local events, partnerships and community moments",
          "Offers and seasonal promotions planned in advance",
        ],
      },
    ],
    contentIdeas: [
      "A day in the life of the business",
      "Answers to the three questions customers ask most",
      "Before-and-after or process content",
      "Thank-you posts for local partners and suppliers",
      "Simple tips related to your product or service",
    ],
    platforms: ["facebook", "instagram", "linkedin"],
    faqs: [
      {
        question: "What is affordable social media management for a small business?",
        answer:
          "Affordable means paying for the work that actually moves your business forward. Our Starter package focuses on one or two platforms with a manageable number of posts, so you get consistency without paying for extras you do not need.",
      },
      {
        question: "Can I start with a small package and grow later?",
        answer:
          "Yes. Many small businesses start with one platform and add content, advertising or extra platforms once they see what works.",
      },
    ],
    services: ["social-media-management", "facebook-management", "instagram-management", "social-media-strategy"],
    seo: {
      title: "Social Media Management for Small Business | Australia",
      description:
        "Wearing every hat? Get affordable social media management for small business: a lean plan, real content and clear monthly reporting.",
      primaryKeyword: "social media management for small business",
      secondaryKeywords: ["affordable social media management", "small business social media Australia", "social media help for small business"],
    },
  },
  {
    slug: "ecommerce",
    name: "Social Media Management for eCommerce",
    shortName: "eCommerce",
    icon: "shopping-bag",
    summary: "Product-led content, social commerce and ads that support online sales.",
    h1: "Social Media Management for eCommerce Brands",
    answer:
      "Social media management for eCommerce combines product-focused content, shoppable features, community building and paid social to help online stores attract new customers, build trust and support repeat purchases.",
    intro: [
      "Online shoppers cannot touch your products, so social media does much of the work a shopfront would. It shows products in use, answers questions, provides social proof and keeps your brand top of mind between purchases.",
      "We work with Shopify, WooCommerce and other online stores to connect social activity with real sales data.",
    ],
    challenges: [
      { title: "Rising ad costs", text: "Relying on paid ads alone can squeeze margins as costs increase." },
      { title: "Standing out", text: "Competing with large retailers and overseas marketplaces." },
      { title: "Content volume", text: "New products, promotions and formats need a constant supply of creative." },
      { title: "Attribution", text: "Understanding which posts and ads actually contribute to sales." },
    ],
    approach: [
      {
        heading: "Content across the buying journey",
        body: [
          "We plan content for each stage: discovery content for new audiences, consideration content that answers questions and shows proof, and retention content that keeps customers coming back.",
        ],
        list: [
          "Product demonstrations and unboxing videos",
          "User-generated content and customer photos, with permission",
          "Comparisons, sizing guides and how-to content",
          "Launch countdowns and limited-time offers",
        ],
      },
      {
        heading: "Social commerce and tracking",
        body: [
          "We connect your product catalogue to Facebook and Instagram Shops, set up product tagging and make sure your Meta pixel or Conversions API is tracking purchases accurately. That data improves both organic and paid decisions.",
        ],
      },
    ],
    contentIdeas: [
      "Product in use by real customers",
      "Founder story and why the product exists",
      "How it is made or packed",
      "Styling or usage ideas for one product",
      "Customer questions answered on video",
    ],
    platforms: ["instagram", "facebook", "tiktok", "pinterest"],
    faqs: [
      {
        question: "Which social platforms are best for eCommerce in Australia?",
        answer:
          "Instagram and Facebook remain the core for most Australian online stores, with TikTok increasingly important for younger audiences and Pinterest valuable for home, fashion and gifting products.",
      },
      {
        question: "Do you work with Shopify stores?",
        answer:
          "Yes. We regularly connect Shopify catalogues to Meta and TikTok, set up tracking and use sales data to guide content and advertising.",
      },
    ],
    services: ["social-media-advertising", "instagram-management", "tiktok-management", "social-media-content-creation"],
    seo: {
      title: "Social Media Management for eCommerce Brands | Australia",
      description:
        "Need more than likes? Social media management for eCommerce brands: product content, social commerce, UGC and paid social tied to sales.",
      primaryKeyword: "social media management for eCommerce",
      secondaryKeywords: ["eCommerce social media agency", "social media for online stores", "Shopify social media marketing"],
    },
  },
  {
    slug: "restaurants",
    name: "Social Media Management for Restaurants",
    shortName: "Restaurants & Cafés",
    icon: "utensils",
    summary: "Mouth-watering content that fills tables, promotes events and supports bookings.",
    h1: "Social Media Management for Restaurants, Cafés and Bars",
    answer:
      "Social media management for restaurants and cafés focuses on appetising photo and video content, menu updates, events and specials, local community engagement and booking-focused calls to action, so diners discover you and choose you.",
    intro: [
      "Diners decide where to eat with their eyes. Before booking, many check Instagram, Facebook, TikTok or Google to see the food, the space and whether the venue is busy and current.",
      "We help hospitality venues show up consistently, even during the chaos of service.",
    ],
    challenges: [
      { title: "No time during service", text: "Owners and chefs are busiest exactly when content should be captured." },
      { title: "Changing menus", text: "Seasonal dishes, specials and events need fast turnaround." },
      { title: "Local competition", text: "New venues open constantly, and diners love novelty." },
      { title: "Reviews and comments", text: "Feedback arrives at all hours and needs a measured response." },
    ],
    approach: [
      {
        heading: "A content routine that fits around service",
        body: [
          "We create a simple weekly shot list, such as one dish being plated, one team moment and one guest moment, that staff can capture in a few minutes. We handle editing, captions and publishing.",
        ],
      },
      {
        heading: "Turning followers into bookings",
        body: [
          "Every profile should make booking easy. We optimise booking buttons, link in bio, Google Business Profile consistency and highlight covers for menus, events and functions.",
        ],
        list: [
          "Weekly specials and seasonal menu launches",
          "Events, live music and themed nights",
          "Function and private dining promotion",
          "Local collaborations with producers and suppliers",
        ],
      },
    ],
    contentIdeas: [
      "Dish plating in slow motion",
      "Meet the chef or barista",
      "Where our produce comes from",
      "Behind the pass on a busy Friday",
      "Answering the most common booking questions",
    ],
    platforms: ["instagram", "facebook", "tiktok"],
    faqs: [
      {
        question: "How often should a restaurant post on social media?",
        answer:
          "Most venues benefit from four to six posts a week plus regular stories, because diners want to see what is happening now. Stories are ideal for daily specials and last-minute availability.",
      },
      {
        question: "Can you photograph our food?",
        answer:
          "We can coordinate professional food photography with Australian photographers, and we also provide shot lists so your team can capture everyday content on a phone.",
      },
    ],
    services: ["instagram-management", "facebook-management", "community-management", "tiktok-management"],
    seo: {
      title: "Social Media Management for Restaurants & Cafés | Australia",
      description:
        "No time to post during service? Social media management for restaurants, cafés and bars: food content, specials, events and replies.",
      primaryKeyword: "social media management for restaurants",
      secondaryKeywords: ["restaurant social media marketing", "café social media", "hospitality social media agency"],
    },
  },
  {
    slug: "real-estate",
    name: "Social Media Management for Real Estate",
    shortName: "Real Estate",
    icon: "home",
    summary: "Listing, suburb and agent-profile content that builds trust with vendors and buyers.",
    h1: "Social Media Management for Real Estate Agents and Agencies",
    answer:
      "Social media management for real estate builds the profile of agents and agencies through listing content, suburb expertise, market updates and client stories, helping attract vendor appraisals as well as buyer interest.",
    intro: [
      "In real estate, the listing gets the attention, but the agent wins the business. Vendors choose agents they trust and remember, and social media is one of the most effective ways to stay visible in a local market between campaigns.",
      "We manage social media for agencies and individual agents across Australia, with content built around local knowledge rather than generic property memes.",
    ],
    challenges: [
      { title: "Winning listings", text: "Buyers are plentiful; vendors are the scarce, valuable audience." },
      { title: "Agent visibility", text: "Personal brands matter, but agents rarely have time to build them." },
      { title: "Compliance", text: "Property advertising must be accurate and meet state regulations." },
      { title: "Repetitive content", text: "Just listed, just sold posts alone do not build engagement." },
    ],
    approach: [
      {
        heading: "Suburb expertise as content",
        body: [
          "Agents know things about their suburbs that buyers and sellers want to hear: what is changing, which streets are in demand and what local life is really like. We turn that knowledge into short videos, guides and posts that position you as the local expert.",
        ],
      },
      {
        heading: "Listings with more impact",
        body: [
          "We create property reels, carousels and stories for each listing, and use targeted ads to reach likely buyers in the right areas. All property claims are checked against your listing information before publishing. Price guides, edited photos and tenants’ belongings need extra care, so see our guide to [what real estate agents can post](/blog/what-can-real-estate-agents-post-on-social-media).",
        ],
        list: [
          "Property walkthrough Reels",
          "Suburb guides and local business features",
          "Market updates explained simply",
          "Vendor and buyer stories, shared with permission",
        ],
      },
    ],
    contentIdeas: [
      "Three things buyers ask about this suburb",
      "What to fix before selling, and what to leave",
      "Auction day explained",
      "A walk down a favourite local street",
      "Behind the scenes of a campaign launch",
    ],
    platforms: ["instagram", "facebook", "linkedin", "youtube"],
    faqs: [
      {
        question: "Should real estate agents have their own social media accounts?",
        answer:
          "Yes, ideally alongside the agency brand. Personal accounts build trust and recognition, which supports listing appointments. We can manage both, with consistent branding.",
      },
      {
        question: "Do you run ads for property listings?",
        answer:
          "Yes. We run targeted Facebook and Instagram campaigns for listings and appraisal lead generation, complying with Meta’s special ad category rules for housing where they apply.",
      },
    ],
    services: ["instagram-management", "social-media-advertising", "linkedin-management", "social-media-content-creation"],
    seo: {
      title: "Real Estate Social Media Management | Agents & Agencies",
      description:
        "Win more than likes on listings. Real estate social media management for agents: listing content, suburb expertise and agent branding.",
      primaryKeyword: "real estate social media management",
      secondaryKeywords: ["social media for real estate agents", "real estate social media marketing Australia", "property social media"],
    },
  },
  {
    slug: "healthcare-wellness",
    name: "Social Media Management for Healthcare & Wellness",
    shortName: "Healthcare & Wellness",
    icon: "heart-pulse",
    summary: "Compliant, caring content for clinics, practitioners and wellness businesses.",
    h1: "Social Media Management for Healthcare and Wellness Providers",
    answer:
      "Social media management for healthcare and wellness providers delivers educational, trustworthy content for clinics, allied health practitioners, gyms and wellness studios, while respecting patient privacy and Australian advertising rules for health services.",
    intro: [
      "People choose health and wellness providers carefully. They want to know who will treat them, what to expect and whether the practice feels welcoming. Social media can answer those questions before a patient ever calls.",
      "Health advertising in Australia is regulated, so we plan content with care: educational, accurate and free of the claims regulators prohibit.",
    ],
    challenges: [
      { title: "Advertising rules", text: "Regulated health services must avoid testimonials about clinical aspects and misleading claims." },
      { title: "Patient privacy", text: "Content must never compromise patient confidentiality." },
      { title: "Building trust", text: "Patients need reassurance before booking a first appointment." },
      { title: "Busy practitioners", text: "Clinicians have little time to create content between appointments." },
    ],
    approach: [
      {
        heading: "Education first",
        body: [
          "We create content that helps people understand conditions, treatments, preparation and recovery in plain language, reviewed by your practitioners for accuracy. Education builds trust and positions your practice as a reliable source.",
        ],
      },
      {
        heading: "Compliance built into the workflow",
        body: [
          "We plan content with Ahpra advertising guidelines and the Therapeutic Goods Advertising Code in mind where relevant. Your practitioners approve every clinical post, and we avoid testimonials, before-and-after claims and inducements that may breach the rules. We recommend you seek your own compliance advice for complex cases. For practical examples, read [what dentists can post on social media](/blog/what-can-dentists-post-on-social-media).",
        ],
        list: [
          "Meet-the-practitioner introductions",
          "What to expect at your first appointment",
          "Myth-busting and common questions",
          "Practice news, hours and booking information",
        ],
      },
    ],
    contentIdeas: [
      "What happens in an initial consultation",
      "Three stretches for desk workers, demonstrated by a practitioner",
      "Introducing the reception team",
      "How to prepare for your appointment",
      "Seasonal health reminders",
    ],
    platforms: ["facebook", "instagram", "youtube"],
    faqs: [
      {
        question: "Can healthcare practices use testimonials on social media?",
        answer:
          "Regulated health services in Australia face strict rules about testimonials, particularly those about clinical aspects of care. We avoid using them in content and recommend reviewing Ahpra’s current guidance with your professional body.",
      },
      {
        question: "Do you work with allied health practices?",
        answer:
          "Yes. We support physiotherapists, chiropractors, dentists, psychologists, dietitians and other allied health providers, as well as gyms, yoga and pilates studios.",
      },
    ],
    services: ["facebook-management", "instagram-management", "community-management", "social-media-content-creation"],
    seo: {
      title: "Healthcare Social Media Management | Clinics & Wellness",
      description:
        "Worried about advertising rules? Healthcare social media management for Australian clinics: educational, privacy-safe, planned content.",
      primaryKeyword: "healthcare social media management",
      secondaryKeywords: ["social media for medical practices", "allied health social media", "wellness social media marketing"],
    },
  },
  {
    slug: "beauty",
    name: "Social Media Management for Beauty Businesses",
    shortName: "Beauty & Salons",
    icon: "sparkles",
    summary: "Polished visuals, transformations and booking-focused content for salons and beauty brands.",
    h1: "Social Media Management for Beauty Salons and Brands",
    answer:
      "Social media management for beauty businesses showcases services, results, products and team skills through high-quality visuals and short-form video, while making it easy for followers to book appointments or buy products.",
    intro: [
      "Beauty is one of the most visual industries on social media. Clients browse your work before booking, compare styles and look for a salon or brand that matches their taste.",
      "We help hair salons, beauty therapists, nail studios, barbers, cosmetic brands and skincare businesses keep their feeds polished and active.",
    ],
    challenges: [
      { title: "High visual standards", text: "Feeds need to look as good as the services you deliver." },
      { title: "Fully booked, then quiet", text: "Demand fluctuates, and social media should help fill gaps." },
      { title: "Trend speed", text: "Styles and products change quickly." },
      { title: "Claims and compliance", text: "Cosmetic and skincare claims must not be misleading." },
    ],
    approach: [
      {
        heading: "Show the work, show the people",
        body: [
          "We plan content that balances finished looks, process videos, product education and team personality. Clients want to see results, but they also want to feel comfortable with the person holding the scissors or brush. For ideas and the rules on client photos and injectables, read [what beauty salons can post](/blog/what-can-beauty-salons-post-on-social-media).",
        ],
        list: [
          "Transformation Reels, shared with client permission",
          "Product education and routines",
          "Team introductions and specialities",
          "Last-minute availability in stories",
        ],
      },
      {
        heading: "Making booking effortless",
        body: [
          "We connect booking platforms such as Fresha, Timely or Square to your Instagram and Facebook profiles, and use stories to promote available appointments during quieter periods.",
        ],
      },
    ],
    contentIdeas: [
      "Process video from start to finish",
      "Aftercare tips for a popular service",
      "Product ingredient spotlight",
      "Ask the stylist: common questions",
      "Seasonal looks for Australian weather",
    ],
    platforms: ["instagram", "tiktok", "facebook", "pinterest"],
    faqs: [
      {
        question: "Can you post client transformation photos?",
        answer:
          "Yes, with the client’s written permission. We provide a simple consent process and avoid editing results in ways that would misrepresent the service.",
      },
      {
        question: "Which platform is best for a beauty salon?",
        answer:
          "Instagram is usually the priority for salons, supported by TikTok for reach and Facebook for local community and older clients.",
      },
    ],
    services: ["instagram-management", "tiktok-management", "social-media-content-creation", "community-management"],
    seo: {
      title: "Beauty Salon Social Media Management | Australia",
      description:
        "Great work but a quiet feed? Beauty salon social media management for hair, nail and skin brands: Reels, visuals and booking-ready profiles.",
      primaryKeyword: "beauty salon social media management",
      secondaryKeywords: ["social media for hair salons", "beauty brand social media", "salon Instagram marketing"],
    },
  },
  {
    slug: "professional-services",
    name: "Social Media Management for Professional Services",
    shortName: "Professional Services",
    icon: "briefcase",
    summary: "Credible, expert-led content for accountants, lawyers, consultants and advisers.",
    h1: "Social Media Management for Professional Service Firms",
    answer:
      "Social media management for professional services builds credibility for accountants, lawyers, financial advisers, consultants and similar firms through expert commentary, practical explanations and people-focused content, mainly on LinkedIn and Facebook.",
    intro: [
      "Professional services are bought on trust. Prospective clients want evidence that you understand their situation, communicate clearly and are easy to work with. Social media gives them a low-pressure way to get to know your firm.",
      "We help firms share expertise without giving away the advice they charge for, and without sounding like a textbook.",
    ],
    challenges: [
      { title: "Complex topics", text: "Technical subjects need to be explained simply and accurately." },
      { title: "Regulatory care", text: "General information must not read as personal advice." },
      { title: "Partner time", text: "The experts with the best insights have the least time." },
      { title: "Differentiation", text: "Many firms look and sound the same online." },
    ],
    approach: [
      {
        heading: "Expertise in plain English",
        body: [
          "We interview your team about the questions clients ask, changes in legislation or the market, and common mistakes they see. We turn that into short posts, carousels and videos, with appropriate general-information disclaimers where needed.",
        ],
        list: [
          "EOFY and tax-time explainers for accountants",
          "Common misconceptions explained by lawyers",
          "Planning checklists for advisers and consultants",
          "Team profiles and firm culture",
        ],
      },
      {
        heading: "LinkedIn as a business development channel",
        body: [
          "We help partners and senior staff build their personal profiles alongside the firm’s page, so the people clients will actually work with become familiar faces.",
        ],
      },
    ],
    contentIdeas: [
      "Five questions to ask before you hire an accountant",
      "What changes on 1 July",
      "A partner’s view on a recent industry change",
      "Client success story, shared with permission",
      "Inside our team’s volunteer day",
    ],
    platforms: ["linkedin", "facebook", "youtube"],
    faqs: [
      {
        question: "Is social media appropriate for law and accounting firms?",
        answer:
          "Yes, when it is done professionally. Educational, accurate content builds trust and keeps your firm top of mind for referrals. We work within your professional obligations and include disclaimers where appropriate.",
      },
      {
        question: "How do you make sure content is accurate?",
        answer:
          "Every technical post is reviewed and approved by a qualified member of your team before publication.",
      },
    ],
    services: ["linkedin-management", "social-media-strategy", "social-media-content-creation", "social-media-reporting-analytics"],
    seo: {
      title: "Social Media for Professional Services | Law & Accounting",
      description:
        "Expertise is hard to show online. We manage social media for professional services firms: LinkedIn content and plain-English posts.",
      primaryKeyword: "social media for professional services",
      secondaryKeywords: ["social media for accountants", "law firm social media", "financial adviser social media"],
    },
  },
  {
    slug: "retail",
    name: "Social Media Management for Retail Businesses",
    shortName: "Retail",
    icon: "shopping-cart",
    summary: "Drive foot traffic and online orders with timely product and promotion content.",
    h1: "Social Media Management for Retail Stores",
    answer:
      "Social media management for retail businesses promotes new arrivals, promotions, in-store experiences and local events, helping bricks-and-mortar and omnichannel retailers attract foot traffic, online orders and loyal repeat customers.",
    intro: [
      "Retailers compete with online giants on price, but they win on experience, curation and local connection. Social media is where you can show what makes your store worth visiting.",
      "We support independent retailers, boutiques, homewares stores, gift shops and multi-location retailers across Australia.",
    ],
    challenges: [
      { title: "Foot traffic", text: "Turning online attention into in-store visits." },
      { title: "Constant newness", text: "New stock, promotions and seasonal changes need fast content." },
      { title: "Peak periods", text: "Christmas, EOFY and Black Friday need planning months ahead." },
      { title: "Multiple channels", text: "Store, website and marketplaces all need consistent messaging." },
    ],
    approach: [
      {
        heading: "Product storytelling",
        body: [
          "Rather than just posting product photos, we show how products fit into customers’ lives: styling ideas, gift guides, staff picks and short demonstrations that make people want to visit.",
        ],
        list: [
          "New arrivals and restock announcements",
          "Staff picks and gift guides",
          "In-store events and workshops",
          "Click-and-collect and delivery reminders",
        ],
      },
      {
        heading: "Planning around the retail calendar",
        body: [
          "We build an annual calendar covering Mother’s Day, Father’s Day, EOFY, Click Frenzy, Black Friday, Christmas and Boxing Day, so campaigns are ready before the rush.",
        ],
      },
    ],
    contentIdeas: [
      "Unboxing new stock",
      "Staff pick of the week",
      "How to style one item three ways",
      "A tour of the store",
      "Gift guide by budget",
    ],
    platforms: ["instagram", "facebook", "tiktok", "pinterest"],
    faqs: [
      {
        question: "Can social media increase foot traffic to my store?",
        answer:
          "It can contribute, particularly when content highlights events, new arrivals and offers, and when local targeting is used for ads. We track signals such as direction requests, calls and promo code use where possible.",
      },
      {
        question: "Do you manage social media for multiple store locations?",
        answer:
          "Yes. We can manage a central brand account with location-specific content, or individual location pages with consistent branding.",
      },
    ],
    services: ["instagram-management", "facebook-management", "social-media-marketing", "pinterest-management"],
    seo: {
      title: "Retail Social Media Management | Australian Stores",
      description:
        "Need more people through the door? Retail social media management for Australian stores: product stories and seasonal campaigns.",
      primaryKeyword: "retail social media management",
      secondaryKeywords: ["social media for retail stores", "boutique social media marketing", "retail marketing Australia"],
    },
  },
  {
    slug: "education",
    name: "Social Media Management for Education & Training",
    shortName: "Education & Training",
    icon: "graduation-cap",
    summary: "Enrolment-focused content for RTOs, tutors, course creators and training providers.",
    h1: "Social Media Management for Education and Training Providers",
    answer:
      "Social media management for education and training providers promotes courses, showcases learning outcomes and student experiences, and nurtures prospective students and parents through useful content, helping registered training organisations, tutoring businesses and course creators support enrolments.",
    intro: [
      "Choosing a course or tutor is a considered decision. Prospective students and parents research carefully, compare options and look for evidence that a provider is credible and supportive.",
      "We help education businesses share that evidence clearly and consistently.",
    ],
    challenges: [
      { title: "Long decision cycles", text: "Prospects research for weeks or months before enrolling." },
      { title: "Enrolment peaks", text: "Intakes and terms create pressure at specific times." },
      { title: "Compliance", text: "RTO marketing must accurately represent courses and outcomes." },
      { title: "Multiple audiences", text: "Students, parents, employers and partners need different messages." },
    ],
    approach: [
      {
        heading: "Content that helps people decide",
        body: [
          "We focus on content that answers real questions: what the course involves, what a typical day looks like, who teaches it and what students go on to do. For RTOs, we take care to describe courses and outcomes accurately in line with your obligations. If you run an early learning service, start with our guide to [what childcare centres can post](/blog/what-can-childcare-centres-post-on-social-media).",
        ],
        list: [
          "Trainer and tutor introductions",
          "Course explainers and FAQs",
          "Student experiences, shared with permission",
          "Intake reminders and information sessions",
        ],
      },
      {
        heading: "Nurturing prospects over time",
        body: [
          "We combine organic content with retargeting ads and lead forms, so people who show interest receive helpful reminders until they are ready to enrol.",
        ],
      },
    ],
    contentIdeas: [
      "What you will learn in week one",
      "Meet the trainer",
      "Study tips for busy adults",
      "Career pathways after the course",
      "Information session highlights",
    ],
    platforms: ["facebook", "instagram", "linkedin", "youtube"],
    faqs: [
      {
        question: "Do you work with registered training organisations?",
        answer:
          "Yes. We work with RTOs and plan content and ads to describe courses, fees and outcomes accurately, in line with the Standards for RTOs. Your compliance team approves course-related content.",
      },
      {
        question: "Can social media help fill an upcoming intake?",
        answer:
          "Social media can support enrolments through timely content, information session promotion and lead generation ads. Results depend on demand, timing and your course offer.",
      },
    ],
    services: ["facebook-management", "linkedin-management", "youtube-management", "social-media-advertising"],
    seo: {
      title: "Social Media Management for Education | RTOs & Tutors",
      description:
        "Need to fill your next intake? Social media management for education: course content, trainer profiles and enrolment campaigns.",
      primaryKeyword: "social media management for education",
      secondaryKeywords: ["RTO social media marketing", "social media for tutors", "training provider marketing"],
    },
  },
  {
    slug: "home-services",
    name: "Social Media Management for Home Services",
    shortName: "Home Services & Trades",
    icon: "wrench",
    summary: "Job showcases and local trust signals for tradies, cleaners and home service businesses.",
    h1: "Social Media Management for Tradies and Home Service Businesses",
    answer:
      "Social media management for home services showcases completed jobs, team expertise and reliability for tradies, cleaners, landscapers, builders and other home service businesses, helping local homeowners trust you enough to call for a quote.",
    intro: [
      "When someone needs a plumber, electrician, cleaner or builder, they want to know you turn up, do good work and leave the place tidy. Social media is the easiest place to prove it, with real photos of real jobs.",
      "We manage social media for trades and home service businesses that are busy on the tools and have no time for posting.",
    ],
    challenges: [
      { title: "On the tools all day", text: "No time to write posts or edit videos after a long day." },
      { title: "Local trust", text: "Homeowners want proof of quality and reliability before calling." },
      { title: "Seasonal demand", text: "Work can swing between flat out and quiet." },
      { title: "Standing out locally", text: "Many competitors offer similar services in the same area." },
    ],
    approach: [
      {
        heading: "Real jobs, real proof",
        body: [
          "Before-and-after photos, short job videos and team profiles do more for a tradie’s reputation than any slogan. We give your team a simple way to send us photos from site, and we turn them into polished posts. In most states your licence details belong on them too, as our guide to [licence numbers on social media](/blog/do-tradies-need-licence-number-on-social-media) explains.",
        ],
        list: [
          "Before-and-after job showcases",
          "Quick tips homeowners can use",
          "Meet the team and the van",
          "Seasonal reminders, such as gutter cleaning before storm season",
        ],
      },
      {
        heading: "Local targeting",
        body: [
          "Home service businesses work in defined areas. We use local hashtags, location tags and suburb-targeted ads so your content reaches homeowners you can actually service.",
        ],
      },
    ],
    contentIdeas: [
      "Before and after of the week",
      "One common problem and how to spot it early",
      "What our quote includes",
      "Tool or vehicle tour",
      "Respecting your home: how we leave the site",
    ],
    platforms: ["facebook", "instagram", "youtube"],
    faqs: [
      {
        question: "Do tradies really need social media?",
        answer:
          "Many homeowners check a tradie’s Facebook or Instagram before calling, especially for larger jobs. An active page with recent work builds confidence and can help you win better-quality jobs.",
      },
      {
        question: "What do I need to send you?",
        answer:
          "Just photos and short videos from jobs, ideally before and after. We will give you a simple checklist and a shared folder or messaging option to send them through.",
      },
    ],
    services: ["facebook-management", "social-media-management", "social-media-advertising", "youtube-management"],
    seo: {
      title: "Social Media for Tradies & Home Services | Australia",
      description:
        "On the tools all day? We run social media for tradies, cleaners and home services: job showcases, local targeting and trust-building posts.",
      primaryKeyword: "social media for tradies",
      secondaryKeywords: ["home services social media marketing", "social media for cleaning businesses", "tradie marketing Australia"],
    },
  },
];

export const industryMap = new Map(industries.map((i) => [i.slug, i]));

export function getIndustry(slug: string) {
  return industryMap.get(slug);
}
