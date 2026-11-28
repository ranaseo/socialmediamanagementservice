import type { Post } from "@/types";

export const blogCategories = [
  { slug: "social-media-management", name: "Social Media Management" },
  { slug: "social-media-marketing", name: "Social Media Marketing" },
  { slug: "facebook-marketing", name: "Facebook Marketing" },
  { slug: "instagram-marketing", name: "Instagram Marketing" },
  { slug: "linkedin-marketing", name: "LinkedIn Marketing" },
  { slug: "tiktok-marketing", name: "TikTok Marketing" },
  { slug: "content-creation", name: "Content Creation" },
  { slug: "small-business-marketing", name: "Digital Marketing for Small Business" },
  { slug: "social-media-strategy", name: "Social Media Strategy" },
  { slug: "australian-business-marketing", name: "Australian Business Marketing" },
] as const;

export type BlogCategorySlug = (typeof blogCategories)[number]["slug"];

/**
 * Published articles. Only add an article here when it is complete, original
 * and reviewed. Planned topics live in `plannedPosts` and are not published.
 */
export const posts: Post[] = [
  {
    slug: "social-media-management-services-australia-guide",
    title: "Social Media Management Services in Australia: Complete Guide",
    description:
      "What social media management includes, how it works, what it costs and how to decide whether to outsource it. A practical guide for Australian businesses.",
    category: "social-media-management",
    published: "2026-11-28",
    readingMinutes: 9,
    primaryKeyword: "social media management services Australia",
    answer:
      "Social media management services cover the planning, creation, publishing, monitoring and reporting of your business’s social media content. In Australia, businesses typically outsource it to an agency or freelancer to save time, improve consistency and connect social media activity to business goals.",
    sections: [
      {
        heading: "What social media management includes",
        body: [
          "The term gets used loosely, so it helps to break it into parts. A complete social media management service usually covers six areas. Some providers offer them all; others specialise in one or two.",
        ],
        list: [
          "Strategy: deciding goals, audiences, platforms and content themes",
          "Content creation: designing graphics, editing video and writing captions",
          "Publishing: scheduling posts at suitable times on each platform",
          "Community management: replying to comments, messages and reviews",
          "Advertising: running paid campaigns, usually as an add-on",
          "Reporting: measuring results and recommending changes",
        ],
      },
      {
        heading: "Who uses social media management services?",
        body: [
          "The most common clients are small and medium businesses where the owner or a small team has been handling social media on top of everything else. Typical examples include cafés and restaurants, trades and home services, allied health clinics, real estate agencies, online stores, salons and professional service firms.",
          "Larger organisations also outsource, often to add production capacity or specialist skills such as short-form video or paid social, while keeping strategy in-house.",
        ],
      },
      {
        heading: "Agency, freelancer or in-house?",
        body: [
          "Each option has trade-offs. A freelancer can be cost-effective and personal but may have limited capacity and skills. An in-house hire gives you dedicated attention but comes with salary, superannuation, leave and the need for tools and training. An agency gives you a team with complementary skills and continuity when people are away, at a higher monthly fee than most freelancers.",
          "For many Australian small businesses, an agency or experienced freelancer is a practical middle ground until social media is important enough to justify a full-time role.",
        ],
      },
      {
        heading: "How the first three months usually look",
        body: [
          "Month one is mostly setup: onboarding, access, profile optimisation, strategy and the first content plan. Month two is about consistency, with a full content schedule running and early data coming in. By month three, there is enough data to see which topics and formats work, and the plan starts to sharpen.",
          "Be cautious of any provider who promises dramatic results in the first few weeks. Social media builds momentum through consistency.",
        ],
      },
      {
        heading: "Questions to ask before you sign",
        body: ["Whoever you choose, ask these questions upfront:"],
        list: [
          "Which platforms do you recommend for us, and why?",
          "How many posts, videos and stories are included each month?",
          "How does the approval process work?",
          "Who owns the accounts, content and ad account?",
          "What will your monthly report include?",
          "What is the minimum term and notice period?",
        ],
      },
      {
        heading: "Making the decision",
        body: [
          "Outsourcing makes sense when social media matters to your customers, you are not keeping up with it yourself, and you can commit to at least a few months. Start with a clear scope, the right platforms and an agreement on how success will be measured. If you would like a second opinion on your current accounts, our team offers a free consultation.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long before social media management shows results?",
        answer:
          "Most businesses see clearer patterns after about three months of consistent activity. Paid advertising can produce faster results, while organic growth builds gradually.",
      },
      {
        question: "Can I outsource only part of my social media?",
        answer:
          "Yes. Many businesses outsource content creation or reporting only, and keep publishing and replies in-house.",
      },
    ],
    relatedServices: ["social-media-management", "social-media-strategy", "social-media-content-creation"],
  },
  {
    slug: "how-much-does-social-media-management-cost-australia",
    title: "How Much Does Social Media Management Cost in Australia?",
    description:
      "The factors that shape social media management pricing in Australia, what each package level usually includes and how to compare quotes fairly.",
    category: "social-media-management",
    published: "2026-11-28",
    readingMinutes: 7,
    primaryKeyword: "social media management cost Australia",
    answer:
      "Social media management cost in Australia depends mainly on the number of platforms, how much content is produced (especially video), whether community management and advertising are included, and how detailed the strategy and reporting are. Advertising spend is a separate cost paid to the platforms.",
    sections: [
      {
        heading: "The main factors that affect price",
        body: [
          "Two quotes for “social media management” can describe very different amounts of work. These are the variables that move the price most:",
        ],
        list: [
          "Number of platforms managed",
          "Number of posts per month, and the mix of graphics, carousels and video",
          "Original photography or video production versus editing your footage",
          "Community management coverage and response times",
          "Paid advertising management and the size of the ad budget",
          "Depth of strategy, reporting and meetings",
        ],
      },
      {
        heading: "Why video changes the price",
        body: [
          "Short-form video now drives much of the reach on Instagram, TikTok, Facebook and YouTube. Video takes longer to plan, film and edit than a static graphic, so packages with weekly Reels or TikToks cost more. If your budget is limited, a smaller number of strong videos often outperforms a large number of quick graphics.",
        ],
      },
      {
        heading: "Typical package levels",
        body: [
          "Most providers structure their pricing in three tiers. Names vary, but the scope usually looks like this:",
        ],
        list: [
          "Entry level: one or two platforms, a modest number of graphic posts, scheduling and a basic report",
          "Mid level: two or three platforms, short-form video, community management and more detailed reporting",
          "Full service: multiple platforms, campaigns, advertising management, regular strategy sessions and in-depth analytics",
        ],
      },
      {
        heading: "Advertising spend is separate",
        body: [
          "Management fees pay for the work. Ad spend is the money paid to Meta, TikTok, LinkedIn or Pinterest to show your ads. Reputable providers keep these separate and let you pay the platform directly, so you can see exactly where your budget goes.",
        ],
      },
      {
        heading: "How to compare quotes fairly",
        body: [
          "Put quotes side by side and compare deliverables rather than headline prices. Check the number and type of posts, who creates the content, how many revisions are included, response times, reporting depth and contract terms. A cheaper quote with no strategy or reporting can cost more in the long run if the work does not support your goals.",
        ],
      },
      {
        heading: "Getting an accurate quote",
        body: [
          "The most accurate pricing comes after a short conversation about your goals, platforms and existing content. Our pricing page explains what each of our packages includes, and we provide a tailored quote after a free consultation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is GST included in social media management prices?",
        answer:
          "It depends on the provider. Always check whether a quote includes or excludes GST. Our prices are shown excluding GST unless stated otherwise.",
      },
      {
        question: "Are cheap social media packages worth it?",
        answer:
          "They can be, if the scope suits your needs and the content quality is good. Be wary of packages that rely on generic templates, offer no reporting or promise follower growth.",
      },
    ],
    relatedServices: ["social-media-management", "social-media-advertising", "social-media-content-creation"],
  },
  {
    slug: "how-to-choose-a-social-media-management-agency",
    title: "How to Choose a Social Media Management Agency",
    description:
      "A practical checklist for choosing a social media agency in Australia: what to look for, questions to ask and red flags that should make you pause.",
    category: "social-media-strategy",
    published: "2026-11-28",
    readingMinutes: 7,
    primaryKeyword: "how to choose a social media agency",
    answer:
      "Choose a social media management agency by checking that it understands your business goals, has relevant experience, explains its process and reporting clearly, lets you keep ownership of your accounts, and makes no unrealistic guarantees about followers or sales.",
    sections: [
      {
        heading: "Start with your goals",
        body: [
          "Before speaking to agencies, write down what you want social media to do for your business. More enquiries? Stronger brand awareness? Support for recruitment? Clear goals help you judge whether an agency’s recommendations make sense, rather than being swayed by impressive-looking content.",
        ],
      },
      {
        heading: "What to look for",
        body: [],
        list: [
          "Relevant work: examples in your industry or for businesses with similar audiences",
          "A clear process: how they plan, create, approve, publish and report",
          "Strategic thinking: questions about your customers and goals, not only your colour palette",
          "Honest reporting: sample reports that connect activity with business results",
          "Account ownership: your business keeps ownership of pages, content and ad accounts",
          "Communication: who your contact is and how quickly they respond",
        ],
      },
      {
        heading: "Questions to ask in the first meeting",
        body: [],
        list: [
          "What would you focus on in the first 90 days, and why?",
          "Which platforms would you not recommend for us?",
          "How do you create content when we are busy?",
          "Can we see a sample monthly report?",
          "How do you handle negative comments or a crisis?",
          "What happens if we decide to end the agreement?",
        ],
      },
      {
        heading: "Red flags",
        body: [
          "Some warning signs are easy to spot once you know them. Be cautious of agencies that guarantee follower numbers or sales, ask for your passwords instead of partner access, cannot explain how they measure success, use the same templates for every client, or lock you into long contracts without discussing it.",
          "Under Australian Consumer Law, businesses must not make misleading claims. An agency that promises outcomes it cannot control is a risk to your reputation as well as your budget.",
        ],
      },
      {
        heading: "Making the final call",
        body: [
          "Shortlist two or three agencies, compare proposals on scope and approach, and choose the one whose thinking you trust. The best fit is usually the agency that asks the most useful questions and explains its recommendations plainly.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I choose a local agency in my city?",
        answer:
          "Not necessarily. Many agencies work remotely across Australia. What matters more is understanding of your market, responsiveness and quality. Local knowledge can be built through good onboarding.",
      },
      {
        question: "How long should an agency contract be?",
        answer:
          "Initial terms of three to six months are common, because social media needs time to build momentum. Make sure the notice period and exit process are clear.",
      },
    ],
    relatedServices: ["social-media-management", "social-media-strategy", "social-media-reporting-analytics"],
  },
  {
    slug: "how-to-build-a-social-media-content-calendar",
    title: "How to Build a Social Media Content Calendar",
    description:
      "A step-by-step method for planning a month of social media content, with content pillars, an Australian key dates list and a simple weekly rhythm.",
    category: "content-creation",
    published: "2026-11-28",
    readingMinutes: 8,
    primaryKeyword: "social media content calendar",
    answer:
      "A social media content calendar is a schedule that shows what you will post, on which platform and when. Build one by setting goals, choosing content pillars, mapping key dates, deciding a realistic posting rhythm, then filling the calendar with specific post ideas a month at a time.",
    sections: [
      {
        heading: "Step 1: Set one or two goals for the month",
        body: [
          "Every month should have a focus, such as promoting a new service, filling quieter weekdays or growing your email list. Goals help you decide which posts deserve a place in the calendar and which are just filler.",
        ],
      },
      {
        heading: "Step 2: Choose three to five content pillars",
        body: [
          "Content pillars are the recurring themes your business talks about. They keep your feed balanced and make idea generation easier. A common set looks like this:",
        ],
        list: [
          "Education: tips, how-tos and answers to customer questions",
          "Proof: results, reviews shared with permission, and behind-the-scenes work",
          "Personality: your team, values and community",
          "Promotion: offers, launches and calls to action",
        ],
      },
      {
        heading: "Step 3: Map Australian key dates",
        body: [
          "Add the dates that matter to your customers. For Australian businesses, these often include:",
        ],
        list: [
          "Australia Day long weekend (January) and back to school (late January to February)",
          "Easter and ANZAC Day (April)",
          "Mother’s Day (May) and End of Financial Year (June)",
          "Father’s Day (September) and school holidays",
          "Click Frenzy and Black Friday (November)",
          "Christmas trading, Boxing Day and summer holidays (December)",
        ],
      },
      {
        heading: "Step 4: Decide a realistic posting rhythm",
        body: [
          "Choose a rhythm you can sustain for three months, not one you can manage for a week. For most small businesses, three to five posts a week on the main platform, plus stories when possible, is a solid starting point.",
        ],
      },
      {
        heading: "Step 5: Fill in specific post ideas",
        body: [
          "Turn pillars into actual posts. Instead of writing “education post”, write “Three signs your hot water system needs servicing”. Specific ideas are faster to produce and easier to approve.",
          "Include the platform, format, caption notes, visual reference and call to action for each post.",
        ],
      },
      {
        heading: "Step 6: Batch, schedule and review",
        body: [
          "Produce content in batches, ideally a week or a month at a time, then schedule it using Meta Business Suite or a scheduling tool. At the end of the month, review which posts performed best and use those lessons in next month’s calendar.",
        ],
      },
    ],
    faqs: [
      {
        question: "What tool should I use for a content calendar?",
        answer:
          "A spreadsheet works perfectly well. Tools such as Meta Business Suite, Notion, Trello or dedicated schedulers add approvals and automatic publishing when you need them.",
      },
      {
        question: "How far ahead should I plan social media content?",
        answer:
          "Plan the themes a quarter ahead and the specific posts a month ahead, leaving room for timely posts and news.",
      },
    ],
    relatedServices: ["social-media-content-creation", "social-media-strategy", "social-media-management"],
  },
  {
    slug: "how-often-should-businesses-post-on-social-media",
    title: "How Often Should Businesses Post on Social Media?",
    description:
      "Practical posting frequency guidelines for Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube, and how to find the right rhythm for your business.",
    category: "social-media-strategy",
    published: "2026-11-28",
    readingMinutes: 6,
    primaryKeyword: "how often should businesses post on social media",
    answer:
      "Most businesses should post consistently rather than constantly: a sustainable starting point is three to five feed posts a week on your main platform, with stories or short videos in between. The right frequency depends on the platform, your audience and how much quality content you can produce.",
    sections: [
      {
        heading: "Consistency beats volume",
        body: [
          "Platforms reward accounts that post regularly and content that people engage with. Posting every day with weak content can hurt more than it helps, because low engagement tells the algorithm your content is not worth showing. A steady rhythm of useful posts builds better results over time.",
        ],
      },
      {
        heading: "Starting points by platform",
        body: ["These are practical starting points for small and medium businesses, not rules:"],
        list: [
          "Facebook: three to five posts a week",
          "Instagram: three to five feed posts or Reels a week, plus stories most days",
          "LinkedIn: two to four company posts a week, plus posts from key people",
          "TikTok: three to five videos a week while you learn what works",
          "Pinterest: several fresh pins a week, published consistently",
          "YouTube: one long-form video a month or more, with regular Shorts",
        ],
      },
      {
        heading: "How to find your own rhythm",
        body: [
          "Start with a frequency you can sustain for three months. Track reach and engagement per post, not just totals. If per-post results stay steady when you add more posts, increase the frequency. If they fall, focus on quality instead.",
        ],
      },
      {
        heading: "When to post",
        body: [
          "Your own insights are the best guide. Check when your followers are online in Meta Business Suite, Instagram Insights or TikTok Analytics. Remember that Australia spans several time zones, so a national audience may need posts timed for both AEST and AWST.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it bad to post too often on social media?",
        answer:
          "It can be, if quality drops or followers feel spammed. Watch per-post engagement and unfollows when you increase frequency.",
      },
      {
        question: "Do stories count as posts?",
        answer:
          "Stories are separate from feed posts. They are ideal for frequent, informal updates and do not crowd your main feed.",
      },
    ],
    relatedServices: ["social-media-management", "social-media-strategy", "instagram-management"],
  },
];

/** Topics in the editorial plan that are not yet written. Not published. */
export const plannedPosts = [
  "Benefits of Hiring a Social Media Manager for Your Business",
  "Social Media Marketing Strategies for Australian Small Businesses",
  "Facebook vs Instagram Marketing: Which Is Better for Your Business?",
  "Organic Social Media vs Paid Advertising",
  "Social Media Marketing Trends Australian Businesses Should Understand",
];

export const postMap = new Map(posts.map((p) => [p.slug, p]));
export function getPost(slug: string) {
  return postMap.get(slug);
}
export function getCategoryName(slug: string) {
  return blogCategories.find((c) => c.slug === slug)?.name ?? slug;
}
export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
