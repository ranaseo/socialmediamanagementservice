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
    slug: "how-to-switch-social-media-agencies",
    title: "How to Switch Social Media Agencies Without Losing Access",
    description:
      "Changing agencies? What to secure before you give notice, what to ask for at handover, and a four-week plan that keeps your accounts posting.",
    category: "small-business-marketing",
    published: "2026-12-28",
    readingMinutes: 8,
    primaryKeyword: "how to switch social media agencies",
    answer:
      "To switch social media agencies safely, confirm your business has full control of every account, read your contract’s notice and exit terms, and save your content and reports before you give notice. Then overlap the two agencies briefly, give the new one partner access, and remove the old one last.",
    sections: [
      {
        heading: "Should you switch, or fix the relationship first?",
        body: [
          "Changing agencies costs you time, so rule out the fixable problems first. If the issue is slow replies, the wrong tone or a vague report, put it in writing, ask for a specific change and give it a month. A good agency will usually welcome the clarity.",
          "Some problems are harder to fix. Consider moving on if you recognise several of these:",
        ],
        list: [
          "You have asked for the same change more than twice and nothing is different",
          "Reports list likes and reach but never mention enquiries, bookings or sales",
          "You cannot get a straight answer about who owns your Page or ad account",
          "Posts could belong to any business in your industry",
          "You only hear from the agency when an invoice is due",
        ],
      },
      {
        heading: "Check who controls your accounts before you say anything",
        body: [
          "This is the step people skip, and the one that causes the most trouble. Before you mention leaving, sign in yourself and look at each account. You want your business, not your agency, to hold the highest level of access.",
        ],
        list: [
          "Facebook and Instagram: open your Meta business portfolio settings and check that the Page, Instagram account and ad account sit in a portfolio your business controls. Your agency should appear as a partner.",
          "LinkedIn: check that at least one person in your business is a super admin of the company Page.",
          "TikTok and YouTube: confirm that the sign-in email, phone number and recovery details belong to your business.",
          "Everything else: list your scheduling tool, Canva or design folders, link-in-bio page, Google Business Profile, analytics and tracking pixel.",
        ],
        image: "/images/blog/social-media-account-ownership.webp",
        imageAlt:
          "Diagram: your business owns every Page, ad account and login. The new agency gets partner access before the changeover, and the old agency loses access last.",
      },
      {
        heading: "What if the agency owns your Page or ad account?",
        body: [
          "It happens often, and usually by accident: the agency set things up in its own portfolio because that was quicker. Raise it early and politely, and ask for a date by which it will be sorted out.",
          "The rules differ by asset. A Facebook Page can sit in only one business portfolio at a time, so the agency needs to release it before your business can add it. Ad accounts are stricter. Meta does not offer a standard way to move an ad account from one portfolio to another, so if the agency’s portfolio owns it, plan for a new ad account in your own portfolio and export the old campaign results first.",
          "TikTok does allow some ad accounts to be [transferred between Business Centers](https://ads.tiktok.com/resources/help/article/transfer-ad-accounts-in-business-center), but eligibility rules apply, campaigns pause during the transfer and pixels do not move automatically. If the setup is tangled, our [account management service](/services/social-media-account-management) covers access audits and Meta portfolio structure.",
        ],
      },
      {
        heading: "Read the contract for these five things",
        body: [
          "The Australian Small Business and Family Enterprise Ombudsman recommends that digital marketing contracts include a simple exit process and the handover of assets, access and passwords. Its [guide to digital marketing](https://www.asbfeo.gov.au/sites/default/files/2024-01/Getting%20the%20most%20out%20of%20your%20digital%20marketing.pdf) is worth reading before you sign with anyone new. In your current agreement, look for:",
        ],
        list: [
          "Notice period: how long it is, and whether notice must be in writing",
          "Minimum term: whether leaving early triggers a fee",
          "Ownership of content: who owns finished posts, raw footage and design files",
          "Handover: what the agency must give you, and by when",
          "Final invoice: what is payable, and whether unused work is credited",
        ],
      },
      {
        heading: "Paying for content does not always mean you own it",
        body: [
          "In Australia, intellectual property created by a contractor generally belongs to the contractor unless the contract says otherwise. [IP Australia](https://ipaustralia.gov.au/understanding-ip/who-owns-ip) lists designs, drawings and logos among its examples. So if your agreement is silent, do not assume you can keep editing and reusing every template and video.",
          "The practical fix is to ask for written confirmation that ownership of the content you paid for passes to your business. If there is a lot at stake, or the agency disagrees, get legal advice before you reuse the material.",
        ],
      },
      {
        heading: "The handover checklist to send your current agency",
        body: [
          "Send one clear list rather than a string of emails. You can copy this one:",
        ],
        list: [
          "Full control of all social accounts, confirmed by a named person in our business",
          "Original design files, brand templates, photos and unedited video",
          "All published captions and any approved posts not yet used",
          "The current content calendar, including everything already scheduled",
          "Monthly reports, plus exports of ad campaign and audience results",
          "Saved replies, common customer questions and any open complaints",
          "A list of every tool connected to our accounts, and who pays for it",
          "The date on which agency staff and partner access will be removed",
        ],
      },
      {
        heading: "A four-week plan for changing over",
        body: [
          "Four weeks is a comfortable pace for most small businesses. Stretch it if your notice period is longer, or if you have ads running.",
        ],
        list: [
          "Week 1, secure: check access, read the contract, download reports and content. Do not announce anything yet.",
          "Week 2, choose: shortlist new agencies, agree the scope in writing and set a start date.",
          "Week 3, hand over: give written notice, send the checklist and agree who publishes until which date.",
          "Week 4, overlap: give the new agency partner access, check that scheduled posts and ads are working, then remove the old agency.",
        ],
        image: "/images/blog/four-week-agency-switch-plan.webp",
        imageAlt:
          "Four-week plan: week 1 secure, week 2 choose, week 3 hand over, week 4 overlap.",
      },
      {
        heading: "Keep posting while you change over",
        body: [
          "The quiet risk in a switch is silence. Customers do not know you are changing agencies. They only see a Page that has stopped, or a message nobody answered.",
          "Ask for two weeks of approved posts to be ready before the final day, and name one person to answer comments and messages during the overlap. Check for scheduled posts in the old agency’s tool too, because they may disappear, or publish twice, once the connection is removed. If you need a simple structure for the gap, use our [content calendar guide](/blog/how-to-build-a-social-media-content-calendar).",
        ],
      },
      {
        heading: "Start the new agency on better terms",
        body: [
          "A switch is a chance to fix what went wrong, not just who does the work. Tell the new agency plainly why you left. Then agree these points before the first post goes live:",
        ],
        list: [
          "Your business owns every account, and the agency works through partner or role-based access",
          "One or two goals that matter to the business, such as quote requests or bookings",
          "What is delivered each month, how approvals work and how quickly messages are answered",
          "What the monthly report shows, including what did not work",
          "How either side can end the agreement, and what is handed over",
        ],
      },
      {
        heading: "How we take over from another agency",
        body: [
          "We work with businesses across Australia, and your accounts stay in your name from the first day. We usually work through partner access rather than passwords, you approve content before it is published, and our reports say what did not work as well as what did.",
          "If you are thinking about a change, you do not need to give notice before talking to us. [Book a free consultation](/contact), tell us which accounts you have and what is frustrating you, and we will talk through what to secure first. You can also see [what our social media management includes](/services/social-media-management) or [compare our packages](/pricing).",
        ],
      },
    ],
    faqs: [
      {
        question: "Will I lose followers if I change social media agencies?",
        answer:
          "Not because of the change itself. Followers belong to the account, so they stay as long as you keep the same account. You only risk losing them if you lose access and have to start a new Page or profile.",
      },
      {
        question: "Should I tell my agency I am leaving before I find a new one?",
        answer:
          "Secure your access and save your content first, then choose the new agency, then give notice. That order means your accounts are protected and there is no long gap in posting.",
      },
      {
        question: "What can I do if my old agency refuses to hand over access?",
        answer:
          "Put the request in writing, refer to the contract and set a reasonable deadline. If that fails, use the platform’s own support process for disputed or lost access. The Australian Small Business and Family Enterprise Ombudsman can point you to dispute support, and a lawyer can advise on your contract.",
      },
      {
        question: "Can two agencies work on the same accounts at once?",
        answer:
          "Yes, for a short overlap. Give each one its own access and agree in writing who publishes, who replies and who manages ads, so that nothing is posted twice or missed.",
      },
    ],
    relatedServices: ["social-media-management", "social-media-account-management", "social-media-reporting-analytics", "social-media-strategy"],
    image: "/images/blog/switch-social-media-agency-cover.webp",
    imageAlt: "A key passing between two phones, with arrows showing account access moving from one agency to another",
  },
  {
    slug: "what-can-ndis-providers-post-on-social-media",
    title: "What Can NDIS Providers Post on Social Media?",
    description:
      "What NDIS providers can post on social media: 15 post ideas that protect participants, how to handle photo consent, and the claims to avoid.",
    category: "australian-business-marketing",
    published: "2026-12-28",
    readingMinutes: 8,
    primaryKeyword: "what can NDIS providers post on social media",
    answer:
      "NDIS providers can post about their services, team, availability, community events and plain-English NDIS information. Participant photos and stories need the person’s informed agreement first. Avoid the NDIS logo, phrases such as “NDIS approved”, and any detail that could identify a participant who has not agreed.",
    sections: [
      {
        heading: "Who is reading your page?",
        body: [
          "Your posts are read by several different people, and each one is looking for something specific. A participant wants to know whether they will be respected. A parent or carer wants to know who will turn up. A support coordinator wants to know what you offer, where, and whether you have capacity this month.",
          "Many provider pages answer none of these questions. They share awareness-day graphics and stock photos, and leave out the suburbs they cover. That is good news for you, because a page that is simply clear and current already stands out.",
        ],
      },
      {
        heading: "15 post ideas that do not need a participant photo",
        body: [
          "You can run a warm, useful page for months without showing a single participant. Start with these:",
        ],
        list: [
          "Current availability: support type, suburbs, days and times",
          "A support worker introduction: their interests, languages and why they do this work",
          "What happens in the first phone call, step by step",
          "What a service agreement is, in plain English",
          "The difference between self-managed, plan-managed and NDIA-managed funding",
          "Questions to ask any provider before you choose one",
          "A walk through your centre, vehicle or activity space while it is empty",
          "An accessibility review of a local park, pool or café",
          "This month’s group activities, with cost, access details and how to book",
          "How you match participants with support workers",
          "How to give feedback or make a complaint, and what happens next",
          "Public holiday hours and who to contact after hours",
          "Staff training your team completed, and what it changes for participants",
          "A thank you to a local club or venue that made access easier",
          "A job ad that is honest about the role, hours and location",
        ],
      },
      {
        heading: "Participant photos and stories: get real agreement",
        body: [
          "The [NDIS Practice Standards](https://www.ndiscommission.gov.au/rules-and-standards/ndis-practice-standards/core-module-rights-and-responsibilities), which registered providers are assessed against, say each participant should understand and agree to what personal information is collected and why, and that includes recorded audio and video. Information should also be given in the language and way of communicating the person is most likely to understand.",
          "A signature on an intake form is a weak basis for a public post. Ask about each specific use, and make it easy to say no. A good consent conversation covers:",
        ],
        list: [
          "The exact photo, video or quote, shown to the person before it is posted",
          "Where it will appear: Facebook, Instagram, website, paid ads or printed flyers",
          "Whether their name, suburb, disability or supports will be mentioned",
          "How long it will be used, and how to ask for it to be taken down",
          "A clear statement that saying no will not affect their supports",
          "Who helped with the decision, if the person uses decision-making support or has a guardian",
        ],
      },
      {
        heading: "Check the small details before you publish",
        body: [
          "People can be identified without their name or face. A school uniform, a house number, a distinctive wheelchair or a tagged location can be enough, especially in a small town. Look at the background of every photo, and avoid posting where a participant is in real time.",
          "The same care applies to staff phones. In September 2026 the NDIS Commission published a [provider alert on respectful conduct online](https://www.ndiscommission.gov.au/media-centre/participant-insight-provider-alert-respectful-conduct-online), reminding providers and workers that the NDIS Code of Conduct applies on social media too. Write a one-page rule for your team: no participant content on personal accounts, and a named person who approves every post.",
        ],
      },
      {
        heading: "Words and logos that get providers into trouble",
        body: [
          "The NDIA says it does not approve or endorse any product or service. According to the agency, businesses that advertise as “NDIS approved” or “100% NDIS funded” are [likely to be breaching Australian Consumer Law](https://www.ndis.gov.au/news/cracking-down-misleading-promotion-ndis-approved-products). Here is what to watch for:",
        ],
        list: [
          "Do not use the NDIS logo. Its [logo guidelines](https://ndis.gov.au/contact/feedback-and-enquiries/ndis-logo-guidelines) say no provider may use it without the NDIA’s written consent.",
          "Registered providers may use the “I/we heart NDIS” and “I/we support NDIS” logos with the tagline “Registered Provider”. Unregistered providers may not.",
          "If you are not registered, do not write “registered” or “official NDIS provider”. Say plainly which participants you can support.",
          "Do not promise that a support will be covered. Funding depends on the person’s plan.",
          "Do not promise outcomes, such as independence within a set time.",
          "If you employ Ahpra-registered practitioners, health advertising rules apply as well, including limits on testimonials.",
        ],
      },
      {
        heading: "Turn a risky post into a useful one",
        body: ["Most problem posts have a good idea underneath. Compare these pairs:"],
        list: [
          "Risky: “NDIS approved cleaning, 100% funded!” Better: “We provide household cleaning for plan-managed and self-managed participants in Logan. Not sure if your plan covers it? Ask your plan manager or call us.”",
          "Risky: “So proud of Sam, who has autism, for catching the bus today!” Better: “Learning a new bus route? Here is how our support workers plan the first three trips with you.”",
          "Risky: “We have capacity! DM us.” Better: “Two weekday morning places open from Monday for community access in Geelong. Two support workers, one who uses Auslan.”",
        ],
        image: "/images/blog/ndis-post-wording-example.webp",
        imageAlt:
          "Two versions of a cleaning post. Risky: NDIS approved cleaning, 100% funded. Better: household cleaning for plan-managed and self-managed participants in Logan.",
      },
      {
        heading: "Make every post accessible",
        body: [
          "Accessibility is part of your service, and people will judge you on it. It also helps everyone who scrolls with the sound off.",
        ],
        list: [
          "Write in short sentences and explain any NDIS term you use",
          "Add captions to every video, and check the automatic ones",
          "Add alt text that describes the image",
          "Put key details in the caption, not only inside a graphic",
          "Capitalise each word in a hashtag, such as #SupportWorkerJobs, so screen readers can read it",
          "Offer more than one way to contact you: phone, email and message",
        ],
      },
      {
        heading: "A simple weekly plan for a small provider",
        body: [
          "Three good posts a week is enough for most small providers. Facebook is a sensible first choice for families and local groups, and LinkedIn helps you stay visible to support coordinators and allied health professionals.",
        ],
        list: [
          "Monday: availability, with support type, suburb and times",
          "Wednesday: one question answered in plain English",
          "Friday: your people, such as a team introduction or a community event",
        ],
        image: "/images/blog/ndis-weekly-posting-plan.webp",
        imageAlt:
          "Weekly posting plan: Monday availability, Wednesday one question answered, Friday your people.",
      },
      {
        heading: "Track enquiries, not likes",
        body: [
          "A post with six likes that brings one good referral has done its job. Ask every new enquiry how they found you, and note whether they are a participant, a family member or a coordinator. After three months you will know which posts to repeat.",
          "Reply quickly as well. Someone looking for support may message several providers at once. Move personal details out of public comments and into a private channel straight away.",
        ],
      },
      {
        heading: "When to get help with your page",
        body: [
          "If posting keeps falling to the bottom of the list, that is normal. Rosters and participants come first. We can plan the month, write in plain English, design accessible posts and schedule them, while your team keeps the final say on every post and on anything involving a participant.",
          "See how we approach [social media for healthcare and wellness providers](/industries/healthcare-wellness), or [book a free consultation](/contact) and bring your current page. We will talk through what to fix first. This article is general information, not legal advice, so check the current NDIS Commission and NDIA guidance for your situation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can NDIS providers advertise on Facebook?",
        answer:
          "Yes. Providers can run Facebook and Instagram ads if the claims are accurate and the ad does not suggest that the NDIA approves or endorses the service. Meta also has its own advertising rules, including limits on ads that imply you know someone’s disability or health condition.",
      },
      {
        question: "Can support workers post about participants on their own accounts?",
        answer:
          "They should not share anything that could identify a participant. The NDIS Code of Conduct covers privacy and respectful behaviour online as well as in person. Set a clear written policy and cover it in induction.",
      },
      {
        question: "Can I share a participant’s testimonial?",
        answer:
          "Only if it is genuine and the person has agreed to that specific use. Never edit it to change its meaning. If the service is provided by an Ahpra-registered practitioner, testimonials about clinical care are restricted in advertising, so check the rules first.",
      },
      {
        question: "Do unregistered NDIS providers follow the same rules?",
        answer:
          "The NDIS Code of Conduct and Australian Consumer Law apply to unregistered providers too. The main difference in marketing is that you must not say or suggest that you are registered.",
      },
    ],
    relatedServices: ["facebook-management", "social-media-content-creation", "community-management", "linkedin-management"],
    image: "/images/blog/ndis-provider-social-media-cover.webp",
    imageAlt: "A camera, a phone showing a photo of a park, and a clipboard with three consent items ticked",
  },
  {
    slug: "social-media-management-services-australia-guide",
    title: "Social Media Management Services in Australia: Complete Guide",
    description:
      "What social media management services in Australia include, how they work, what affects the cost and how to decide whether to outsource.",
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
        image: "/images/blog/social-media-management-six-parts.webp",
        imageAlt:
          "The six parts of social media management: strategy, content, publishing, community, advertising and reporting.",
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
        image: "/images/blog/first-three-months-social-media.webp",
        imageAlt:
          "Timeline: month 1 set up, month 2 get consistent, month 3 sharpen the plan.",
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
    image: "/images/blog/social-media-management-services-cover.webp",
    imageAlt: "A phone showing a video post, surrounded by a calendar, a chat bubble, a bar chart and a megaphone",
  },
  {
    slug: "how-much-does-social-media-management-cost-australia",
    title: "How Much Does Social Media Management Cost in Australia?",
    description:
      "What drives social media management cost in Australia, what each package level usually includes and how to compare quotes fairly.",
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
        image: "/images/blog/social-media-price-factors.webp",
        imageAlt:
          "Six things that move the price: platforms managed, posts per month, amount of video, comments and replies, ad management, and strategy and reports.",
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
        image: "/images/blog/management-fee-vs-ad-spend.webp",
        imageAlt:
          "Two separate costs: the management fee is paid to your agency, and ad spend is paid to platforms such as Meta, TikTok and LinkedIn.",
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
    image: "/images/blog/social-media-management-cost-cover.webp",
    imageAlt: "A calculator with stacks of coins, a price tag and a video tile",
  },
  {
    slug: "how-to-choose-a-social-media-management-agency",
    title: "How to Choose a Social Media Management Agency",
    description:
      "How to choose a social media agency in Australia: what to look for, the questions to ask and the red flags that should make you pause.",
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
        image: "/images/blog/social-media-agency-red-flags.webp",
        imageAlt:
          "Look for relevant work, a clear process, questions about your goals, honest sample reports and account ownership. Red flags are guarantees, password requests, identical templates and undiscussed lock-in.",
      },
      {
        heading: "Making the final call",
        body: [
          "Shortlist two or three agencies, compare proposals on scope and approach, and choose the one whose thinking you trust. The best fit is usually the agency that asks the most useful questions and explains its recommendations plainly.",
          "Already working with someone? Read [how to switch social media agencies](/blog/how-to-switch-social-media-agencies) before you give notice.",
        ],
        image: "/images/blog/choose-agency-three-steps.webp",
        imageAlt:
          "Three steps: set your goals, shortlist two or three agencies, then compare the scope.",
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
    image: "/images/blog/choose-social-media-agency-cover.webp",
    imageAlt: "Three agency profile cards, with the middle one ticked and a magnifying glass over another",
  },
  {
    slug: "how-to-build-a-social-media-content-calendar",
    title: "How to Build a Social Media Content Calendar",
    description:
      "Build a social media content calendar step by step, with content pillars, Australian key dates and a simple weekly rhythm.",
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
          "Content pillars are the recurring themes your business talks about. They keep your feed balanced and make idea generation easier. Some sectors need extra care with photos and claims, as our guide to [what NDIS providers can post](/blog/what-can-ndis-providers-post-on-social-media) shows. A common set looks like this:",
        ],
        list: [
          "Education: tips, how-tos and answers to customer questions",
          "Proof: results, reviews shared with permission, and behind-the-scenes work",
          "Personality: your team, values and community",
          "Promotion: offers, launches and calls to action",
        ],
        image: "/images/blog/social-media-content-pillars.webp",
        imageAlt:
          "Four content pillars: education, proof, personality and promotion.",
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
        image: "/images/blog/content-calendar-six-steps.webp",
        imageAlt:
          "The six steps: set goals, choose pillars, map key dates, pick a rhythm, fill in ideas, then batch, schedule and review.",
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
    image: "/images/blog/social-media-content-calendar-cover.webp",
    imageAlt: "A calendar with coloured days marked for posts, next to a pencil, a photo post and a video post",
  },
  {
    slug: "how-often-should-businesses-post-on-social-media",
    title: "How Often Should Businesses Post on Social Media?",
    description:
      "How often should businesses post on social media? Practical guidelines for Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube.",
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
        image: "/images/blog/posting-frequency-by-platform.webp",
        imageAlt:
          "Starting points: Facebook 3 to 5 posts a week, Instagram 3 to 5, LinkedIn 2 to 4, TikTok 3 to 5 videos, Pinterest several pins a week, YouTube one or more long videos a month.",
      },
      {
        heading: "How to find your own rhythm",
        body: [
          "Start with a frequency you can sustain for three months. Track reach and engagement per post, not just totals. If per-post results stay steady when you add more posts, increase the frequency. If they fall, focus on quality instead.",
        ],
        image: "/images/blog/posting-frequency-test.webp",
        imageAlt:
          "If results per post stay steady when you post more, keep the extra posts. If they fall, post less and improve quality.",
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
    image: "/images/blog/how-often-to-post-cover.webp",
    imageAlt: "An alarm clock between two stacks of social media posts",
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
