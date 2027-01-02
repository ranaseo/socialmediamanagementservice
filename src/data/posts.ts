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
    slug: "what-can-dentists-post-on-social-media",
    title: "What Can Dentists Post on Social Media in Australia?",
    description:
      "What can dentists post on social media in Australia? 20 safe post ideas, plus Ahpra’s rules on reviews, before-and-after photos, veneers and the title Dr.",
    category: "australian-business-marketing",
    tags: ["Dental marketing", "Ahpra advertising rules", "Patient reviews", "Before and after photos", "Post ideas"],
    published: "2027-01-02",
    readingMinutes: 9,
    primaryKeyword: "what can dentists post on social media",
    answer:
      "Dentists in Australia can post oral health education, team introductions, practice news, fees and explanations of treatment. They cannot use reviews that mention symptoms, treatment or results to advertise. Before-and-after photos must be genuine, unedited and matched, and veneers fall under stricter cosmetic advertising guidelines that started in September 2025.",
    sections: [
      {
        heading: "Your practice page is advertising",
        body: [
          "A dental practice’s Facebook or Instagram page feels informal. A birthday photo, a tip about flossing, a nice comment from a patient. To the regulator, much of it is advertising for a health service, and the same law applies to a Reel as to a newspaper ad.",
          "That puts some practices off posting altogether, which is a pity. Nervous patients look at your page to decide whether you seem kind. Most of what reassures them is completely fine to share. This guide starts with those posts, then covers the handful of areas that cause trouble.",
        ],
      },
      {
        heading: "20 dental post ideas that avoid the risky areas",
        body: ["None of these needs a patient photo, a review or a promise about results."],
        subsections: [
          {
            heading: "Calm a nervous patient",
            body: [],
            list: [
              "What happens in the first ten minutes of a check-up",
              "A tour from the front door to the chair, filmed while the room is empty",
              "What that suction noise is, and why we need it",
              "How to tell us you are anxious, and what we can do about it",
              "What to bring to your first visit",
            ],
          },
          {
            heading: "Teach something small",
            body: [],
            list: [
              "How to brush around braces, shown on a model",
              "What to do in the first hour after knocking out a tooth",
              "Why gums bleed, and when to have them looked at",
              "How much toothpaste a three-year-old needs",
              "What a dentist is looking at on an X-ray, using a sample image",
            ],
          },
          {
            heading: "Introduce your people",
            body: [],
            list: [
              "The receptionist who answers the phone, and the question they hear most",
              "A dentist’s training, languages and interests, stated accurately",
              "What an oral health therapist does",
              "How instruments are cleaned between patients",
              "A work anniversary or a day spent at a local school",
            ],
          },
          {
            heading: "Answer practical questions",
            body: [],
            list: [
              "Opening hours over a public holiday, and who to call in an emergency",
              "Which health funds you can claim on the spot",
              "How a written quote works before a larger treatment",
              "Parking, ramps, lifts and the nearest bus stop",
              "How to move an appointment without a fee",
            ],
          },
        ],
        image: "/images/blog/dental-practice-post-ideas.webp",
        imageAlt:
          "Illustration of four dental practice post ideas: tour the empty room, brushing tips on a model, meet the team and parking and hours",
        imageCaption: "Four useful posts with no patient, no review and no promise.",
      },
      {
        heading: "Patient reviews: the rule most practices get wrong",
        body: [
          "The National Law bans testimonials in advertising for a regulated health service. That does not mean every kind word is off limits. What matters is whether the review talks about the clinical side of care.",
          "Ahpra’s [testimonial guidance](https://www.ahpra.gov.au/resources/advertising-hub/resources-for-advertisers/testimonial-tool.aspx) treats a comment as clinical if it mentions a symptom, a diagnosis or treatment, or an outcome, which includes the practitioner’s skill or experience.",
        ],
        subsections: [
          {
            heading: "Two reviews, two answers",
            body: [
              "“The front desk was lovely and they ran on time.” This is about service. You can share it, as long as you publish it complete and unedited.",
              "“Dr Lin fixed my toothache and it didn’t hurt a bit.” This mentions a symptom, treatment and an outcome. You cannot use it in your advertising, even with the patient’s blessing.",
              "Do not trim the second review until it looks like the first. Ahpra says editing or selecting parts of a review can itself be misleading.",
            ],
          },
          {
            heading: "Reviews on Google and on your own page",
            body: [
              "Patients are free to review you on sites you do not control, and you are not expected to remove what they write there. Your own Facebook Page is different because you run it. If a clinical review appears there, you need to take it down or switch the review feature off.",
              "Be careful with replies too. Ahpra warns that engaging with a review on another site may count as using it to advertise. A short thank you for feedback about service is a much safer habit than a warm reply that repeats the treatment. Never confirm in public that someone is your patient.",
            ],
          },
        ],
        image: "/images/blog/dental-review-can-you-share-it.webp",
        imageAlt:
          "Illustration comparing two dental reviews: a comment about friendly reception staff can be shared, a comment about fixing a toothache cannot",
        imageCaption: "Service feedback can be shared whole. Clinical feedback cannot be used in advertising.",
      },
      {
        heading: "Can dentists post before-and-after photos?",
        body: [
          "Yes, with care. The [advertising guidelines](https://www.ahpra.gov.au/Publications/Advertising-resources/Legislation-guidelines/Advertising-guidelines.aspx) say these images are less likely to mislead when the treatment is the only visible change. In practice, that means:",
        ],
        list: [
          "The same angle, distance, lighting, background and expression in both photos",
          "No whitening, smoothing or filters on either image",
          "A real patient of your practice, never a stock photo",
          "A caption that says what was done and that results vary",
          "Written consent that covers this photo, this platform and paid ads if you plan to run them",
        ],
        subsections: [
          {
            heading: "Veneers have a stricter set of rules",
            body: [
              "Since 2 September 2025, separate [guidelines for higher-risk non-surgical cosmetic procedures](https://www.ahpra.gov.au/Resources/Cosmetic-surgery-hub/Cosmetic-procedure-advertising-guidelines) have applied, and dental veneers are named as an example. Teeth whitening is not on the list of examples we read, although the general rules still cover it.",
              "For veneers, say how long after treatment the “after” photo was taken and show a clear warning that outcomes differ between patients. Get consent for advertising separately from consent for treatment. Do not use images of anyone under 18, label the post as adult content, and do not like or reply to a patient’s story about their new smile.",
            ],
          },
        ],
      },
      {
        heading: "Words to take out of your captions",
        body: [
          "Most breaches are not scandalous. They are ordinary marketing phrases that do not belong in health advertising.",
        ],
        list: [
          "“Painless” or “completely safe”. Say what you do to keep people comfortable.",
          "“Specialist in implants”, unless the dentist holds specialist registration in that field. Say how long they have offered the treatment.",
          "“Dr Priya Shah” with no context. Add the profession: “Dr Priya Shah (Dentist)”.",
          "“Don’t wait, book before it’s too late”. Urgency without a clinical reason can encourage care people do not need.",
          "“Free whitening with every check-up”, without the terms. Any offer needs its conditions stated in plain language.",
          "“The best dentist in Parramatta”. You would have to prove it.",
        ],
        subsections: [
          {
            heading: "A caption rewritten",
            body: [
              "Before: “Say goodbye to pain! Our implant experts will give you a perfect smile. Limited spots!”",
              "After: “Missing a tooth? There is usually more than one option, including leaving it alone. At a first visit we look at your gums and bone, explain each choice with its risks and cost, and give you a written quote to take home.” The second version is longer, and it sounds like someone you would trust with a drill.",
            ],
          },
        ],
      },
      {
        heading: "Protect privacy in the background too",
        body: [
          "The Australian Dental Association’s [policy on social media](https://adan.ada.org.au/policy-statement-6-24-social-media-and-dentistry) asks dentists to get consent before involving patients, and notes that sharing photos of treatment outcomes can breach privacy. Faces are only part of it.",
          "Before you post anything filmed in the practice, look for appointment screens, names on X-rays, lab slips and people in the waiting room mirror. A case described in enough detail can identify someone in a small town, even without a photo.",
        ],
      },
      {
        heading: "A five-minute check before every post",
        body: [
          "Give one person the final say. They do not have to be a dentist, but a dentist should approve anything about treatment.",
        ],
        list: [
          "Does it mention a result, or promise one?",
          "Does it use a patient’s words about their care?",
          "Is anyone identifiable, and do we have their written consent for this use?",
          "Are names, titles and qualifications exactly right?",
          "If there is an offer, are the terms easy to find?",
        ],
        subsections: [
          {
            heading: "Shared posts count",
            body: [
              "The check applies to content you did not make. If you share a supplier’s video or an influencer’s story, the claims in it appear on your page. Comments need watching as well, and our guide to [who is responsible for comments on your page](/blog/who-is-responsible-for-comments-on-your-facebook-page) explains how to set up a daily routine.",
            ],
          },
        ],
        image: "/images/blog/dental-post-approval-check.webp",
        imageAlt:
          "Illustrated five-point check for dental social media posts: no promised result, no clinical review, consent in writing, titles correct, terms shown",
        imageCaption: "Print it, and keep it beside whoever presses publish.",
      },
      {
        heading: "How often should a dental practice post?",
        body: [
          "Two or three posts a week is enough for one practice. Try one that teaches, one that introduces a person and one that answers a practical question. Film several short clips on a quiet afternoon and you have a month of material. Our [content calendar guide](/blog/how-to-build-a-social-media-content-calendar) shows how to lay it out.",
          "Then track phone calls and online bookings, not likes. Add “How did you hear about us?” to your new patient form and read the answers every month.",
        ],
      },
      {
        heading: "Where to start",
        body: [
          "Scroll back through your last 30 posts with the five checks beside you. Remove the clinical testimonials, correct the titles, then film one calm walk through your practice. That single video will do more for an anxious patient than another smile photo.",
          "If you would like help, we plan, write and design posts for clinics, and your practitioners approve everything clinical before it goes out. See how we work with [healthcare and wellness providers](/industries/healthcare-wellness), or [book a free consultation](/contact). If your practice also offers cosmetic injectables, read our guide to [what salons and cosmetic clinics can post](/blog/what-can-beauty-salons-post-on-social-media) as well.",
          "This article is general information, not legal advice. Check the current Ahpra and Dental Board guidance, or ask your indemnity insurer, before you rely on it.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can dentists share Google reviews on Instagram?",
        answer:
          "Only reviews about service, such as friendly staff or easy parking, and only complete and unedited. A review that mentions a symptom, treatment or result is a testimonial, and sharing it on your page uses it as advertising.",
      },
      {
        question: "Can a dental practice ask patients for reviews?",
        answer:
          "Patients can post reviews on independent sites, and the law does not stop them. Keep any request neutral, do not suggest what to write, do not reward positive reviews, and do not republish the clinical ones in your own marketing.",
      },
      {
        question: "Do I need consent to post a photo of a patient’s teeth?",
        answer:
          "Get written consent even if only the teeth are visible. It is still an image from someone’s treatment, and details in the caption can identify them. Tell the patient exactly where it will appear and how they can change their mind.",
      },
      {
        question: "Can dentists run Facebook and Instagram ads?",
        answer:
          "Yes. The same health advertising rules apply to paid ads, and Meta has policies of its own on health and personal attributes. Ads for veneers must not target people under 18.",
      },
      {
        question: "Do these rules apply to the whole practice or only to dentists?",
        answer:
          "They apply to anyone advertising a regulated health service, including practice owners and companies. Using a marketing agency does not remove that responsibility, so keep final approval inside the practice.",
      },
    ],
    relatedServices: ["social-media-content-creation", "facebook-management", "instagram-management", "community-management"],
    image: "/images/blog/dental-practice-social-media-cover.webp",
    imageAlt:
      "Illustration of a large smiling tooth beside a phone showing a dental practice post, with a toothbrush, toothpaste and a plant",
  },
  {
    slug: "what-can-real-estate-agents-post-on-social-media",
    title: "What Real Estate Agents Can Post on Social Media in 2027",
    description:
      "What can real estate agents post on social media? 16 ideas beyond just sold, plus Australian rules on price guides, edited photos, tenants and early teasers.",
    category: "australian-business-marketing",
    tags: ["Real estate marketing", "Underquoting", "Property photos", "Tenant consent", "Post ideas"],
    published: "2027-01-02",
    readingMinutes: 9,
    primaryKeyword: "what can real estate agents post on social media",
    answer:
      "Real estate agents can post listings, suburb guides, market explainers, auction results and team content on social media. A listing post is advertising, so the price, photos and timing must follow your state’s rules. In NSW, do not promote a home for sale before the contract is prepared, and get a tenant’s written consent before showing their belongings.",
    sections: [
      {
        heading: "Just listed, just sold, just like everyone else",
        body: [
          "Open the feeds of five agents in the same suburb and try to tell them apart. Most are a wall of sold stickers. Buyers scroll past, and owners thinking about selling learn only that you sell houses, which they already knew.",
          "The posts that win a listing answer the question an owner is really asking: does this person know my street, and will they tell me the truth? Below are ideas that do that, followed by the rules that catch agents out. Several of those rules changed in 2026.",
        ],
      },
      {
        heading: "16 post ideas that are not a sold sticker",
        body: ["Aim for one listing post to every two of these."],
        subsections: [
          {
            heading: "Show you know the area",
            body: [],
            list: [
              "A one-minute walk down a street, naming what changes at each end",
              "What you can buy here at three different budgets, using recent public sales",
              "The café, park or school gate that buyers always ask about",
              "What a new train station or zoning change means, with a link to the source",
            ],
          },
          {
            heading: "Help an owner get ready to sell",
            body: [],
            list: [
              "Three repairs worth doing before a sale, and three to leave alone",
              "What happens in the week before the first open home",
              "Auction or private sale: how to decide",
              "What is in your fee, and what is extra",
            ],
          },
          {
            heading: "Help a buyer feel less lost",
            body: [],
            list: [
              "How to read a contract summary, and when to call a conveyancer",
              "What to check at an open home in the first five minutes",
              "How bidding works, filmed in an empty room",
              "What a building report does and does not cover",
            ],
          },
          {
            heading: "Show how you work",
            body: [],
            list: [
              "The property manager’s morning, minus the addresses",
              "An honest story about a campaign that took longer than planned, with the seller’s permission",
              "How you handled 40 enquiries on one rental",
              "A new team member and the patch they will look after",
            ],
          },
        ],
        image: "/images/blog/real-estate-post-ideas-beyond-just-sold.webp",
        imageAlt:
          "Illustration of four real estate post ideas: walk the street, what to fix first, auction explained and a day with the team",
        imageCaption: "Local knowledge is the one thing a portal listing cannot show.",
      },
      {
        heading: "Before you tease a property",
        body: [
          "“Coming soon” posts are popular and risky. In NSW, a residential property cannot be offered for sale until a contract has been prepared, and the government’s [guidance on sales contracts](https://www.nsw.gov.au/housing-and-construction/property-professionals/working-as-an-agent/sales-contracts) says promoting a property in any way that could reasonably suggest it is for sale counts as an offer. We read that as covering a story, a Reel or a blurred front door.",
          "The mistake often comes from someone who is not the agent. An industry report described [agencies exposed by outside marketers](https://www.realestatebusiness.com.au/marketing/22466-thousands-in-fines-how-social-media-can-land-agents-in-hot-water) who did not know a contract and an agency agreement had to be in place first. Whoever schedules your posts needs a clear signal that a property is ready.",
        ],
        list: [
          "The agency agreement is signed",
          "The contract is ready, where your state requires it",
          "The seller has approved the photos and wording",
          "The price wording matches the agreement",
          "Any tenant has been told and has agreed to what is shown",
        ],
      },
      {
        heading: "What can you say about price?",
        body: [
          "Underquoting rules apply to what you advertise, and a caption is advertising. So is a reply to “How much?” in the comments. The details depend on where the property is.",
        ],
        subsections: [
          {
            heading: "New South Wales",
            body: [
              "NSW planned to make a price compulsory in sales advertising from 17 November 2026, then [paused the change](https://www.abc.net.au/news/2026-11-16/nsw-house-price-advertising-underquoting-laws/107390420) the day before. Training provider Edutive reports that the reforms are [postponed to 1 December 2027](https://edutive.com.au/blog/nsw-underquoting-reforms-selling-agents).",
              "The older rules still apply. If you state a price, it cannot be below your reasonable estimate. A range can spread by no more than 10 per cent, and phrases such as “offers over” or “$900,000+” are out, according to the state’s [underquoting guidance](https://www.nsw.gov.au/housing-and-construction/property-professionals/working-as-an-agent/underquoting-guidance).",
            ],
          },
          {
            heading: "Victoria",
            body: [
              "New rules began on 1 October 2026. For an auction or fixed-date sale, the seller’s reserve must be published at least seven days before. Prices may be a single figure or a range of up to 10 per cent, without words such as “from” or “above”. Online ads must be updated within one business day if the estimate changes. [Consumer Affairs Victoria](https://www.consumer.vic.gov.au/licensing-and-registration/estate-agents/running-your-business/understanding-underquoting) has the full list, so add your old social posts to the things you update.",
            ],
          },
          {
            heading: "Queensland",
            body: [
              "For an auction, the seller and agent [cannot give buyers a price guide](https://www.qld.gov.au/housing/buying-owning-home/advice-buying-home/ways-to-buy-your-home/buying-at-auction) at all. That makes the comments section a trap. Save a polite reply that explains why you cannot answer and offers recent comparable sales instead.",
            ],
          },
        ],
        image: "/images/blog/real-estate-price-rules-by-state.webp",
        imageAlt:
          "Illustrated summary of property price advertising rules: NSW range up to 10 per cent, Victoria reserve published 7 days before, Queensland no auction price guide",
        imageCaption: "Three states, three sets of price rules. Summary only, checked in January 2027.",
      },
      {
        heading: "Edited photos and AI staging",
        body: [
          "Brightening a dark room is usually acceptable. Changing what a buyer will find when they arrive is not. The NSW [advertising guidelines for property agents](https://www.nsw.gov.au/housing-and-construction/property-professionals/working-as-an-agent/advertising-guidelines) say photos must not be altered so they no longer truthfully represent the property, and that digitally adding or removing features is not allowed.",
        ],
        list: [
          "Leave in the power lines, the water tank and the neighbour’s wall",
          "Do not zoom in on a view so that it looks closer",
          "Label photos taken away from the property, such as the beach, as a “location shot”",
          "Replace old photos if the garden or paint has changed",
          "Give distances as facts: “2 km to the station”, not “moments away”",
        ],
        subsections: [
          {
            heading: "What about virtual furniture?",
            body: [
              "The guidance we read does not mention AI by name. The safe approach is to treat it as an edit: change nothing that is fixed to the building, label the image “virtually furnished” on the picture itself, and show the real empty room next to it.",
            ],
          },
        ],
      },
      {
        heading: "Tenants live there, so ask first",
        body: [
          "A rental listing often shows someone else’s life: their bed, their children’s drawings, the bike by the door. The rules on this are getting tighter.",
        ],
        list: [
          "New South Wales: since 21 September 2026, tenants must get notice before photos or videos are taken for publication. If their belongings are still visible, you need to give them a free copy and get written consent before you publish.",
          "Queensland: you need the tenant’s [written permission](https://rta.qld.gov.au/forms-resources/factsheets/taking-photos-in-a-rental-property-fact-sheet-property-managers-owners) to advertise with images that show their possessions. Letting the photographer in does not count as a yes.",
          "Victoria: renters get at least seven days’ written notice, and [can object](https://tenantsvic.org.au/advice/during-your-tenancy/your-landlord-is-selling/) to images that put them at risk of violence or reveal valuables.",
        ],
        subsections: [
          {
            heading: "Consent for a portal is not consent for a Reel",
            body: [
              "A tenant who agrees to listing photos may not expect a video tour of their home to reach thousands of strangers. Ask about social media by name, and take the post down when the property is leased.",
            ],
          },
        ],
        image: "/images/blog/real-estate-tenant-photo-consent.webp",
        imageAlt:
          "Illustration of a lounge room being photographed, with three steps for agents: give notice, show the photos and get written consent",
        imageCaption: "Give notice, show the photos, then get a yes in writing.",
      },
      {
        heading: "Sold posts that help you win the next listing",
        body: [
          "A sold post is still worth making. Check that the seller is happy for the price to be shared, then tell the story behind it. “Sold in 12 days” is a sticker. “We had nine groups through on a wet Saturday, and the two who came back both asked about the school zone” tells the neighbours something.",
          "Keep testimonials real. Consumer Affairs Victoria says agents must not invent quotes or distort what a client said. If a client’s words are long, link to the full review.",
        ],
      },
      {
        heading: "A weekly routine for one agent",
        body: ["Three posts, about an hour in total, and most of it done between appointments."],
        list: [
          "Tuesday: a one-minute suburb video, filmed on the way to an appraisal",
          "Thursday: one listing, with the details an owner would notice",
          "Sunday: one question from the weekend’s opens, answered plainly",
        ],
        subsections: [
          {
            heading: "Measure appraisals, not views",
            body: [
              "A video with 300 local views can beat one with 30,000 from interstate. Ask every owner who books an appraisal what they had seen from you, and keep a simple count. Our guide to [how often to post](/blog/how-often-should-businesses-post-on-social-media) will help you find a pace you can hold through a busy spring.",
            ],
          },
        ],
      },
      {
        heading: "Where to start",
        body: [
          "Check your scheduled posts against the list above, then film one street you know well. Do that every week until the end of the quarter and your page will look like nobody else’s in the suburb.",
          "We help agents and agencies plan local content, edit short videos and schedule listing posts, with your approval on every price and photo. Read about our [real estate social media management](/industries/real-estate), or [book a free consultation](/contact). If tradespeople are part of your network, they may like our guide to [licence numbers on social media](/blog/do-tradies-need-licence-number-on-social-media).",
          "This article is general information, not legal advice. Property rules differ between states and are changing quickly, so confirm the current position with your regulator.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can real estate agents post a property before it is listed?",
        answer:
          "In NSW, not if the post could suggest the home is for sale and no contract has been prepared. Elsewhere, check your state’s rules. In every state, have a signed agency agreement and the seller’s approval first.",
      },
      {
        question: "Do I have to include the price in a social media post?",
        answer:
          "It depends on the state. The NSW plan to make a price compulsory is on hold. Where you do show one, it must follow the underquoting rules and match your other ads. Queensland agents cannot give a price guide for an auction.",
      },
      {
        question: "Can I use AI to edit property photos?",
        answer:
          "Treat AI like any other editing tool. Correcting light is generally fine. Adding, removing or hiding features of the property can mislead buyers. Label virtual furniture clearly and show the original room.",
      },
      {
        question: "Can I post the sale price after an auction?",
        answer:
          "Check with the seller first, because agents must not share a client’s confidential information without authority. In Victoria, sale prices must now be published in the Property Price Statement after a sale becomes unconditional, with some exemptions.",
      },
      {
        question: "Which platform is best for real estate agents in Australia?",
        answer:
          "Instagram and Facebook suit most residential agents, because local owners and buyers use both. LinkedIn is useful for commercial property and recruitment. Choose the one you will keep up, then reuse the same video on the other.",
      },
    ],
    relatedServices: ["instagram-management", "social-media-advertising", "social-media-content-creation", "facebook-management"],
    image: "/images/blog/real-estate-social-media-cover.webp",
    imageAlt:
      "Illustration of a street of colourful houses with a location pin, a for sale sign and a phone showing a property post",
  },
  {
    slug: "do-tradies-need-licence-number-on-social-media",
    title: "Do Tradies Need a Licence Number on Social Media Posts?",
    description:
      "Do tradies need a licence number on social media? What Queensland, NSW, Victoria, SA and WA ask for, where to put it, and 15 job post ideas that win work.",
    category: "small-business-marketing",
    tags: ["Tradie marketing", "Licence number", "Job photos", "Facebook", "Post ideas"],
    published: "2027-01-02",
    readingMinutes: 9,
    primaryKeyword: "do tradies need a licence number on social media",
    answer:
      "In most states, yes. Queensland, South Australia and Victoria specifically list social media among the ads where licensed building trades must show their details, and NSW requires a name and licence number in all advertising. Put both in your page name or bio, on your cover image, and in the caption or graphic of any post that promotes your work.",
    sections: [
      {
        heading: "The short line most tradie pages are missing",
        body: [
          "You finish a bathroom, take a photo, write “Another one done, DM for a quote” and post it from the ute. It takes 30 seconds and it is good marketing. In several states it is also an advertisement, and it may need your licence number on it.",
          "Few customers will complain. A competitor might, and regulators do check. The fix takes about 15 minutes, and it helps you sell, because a number people can look up is one of the strongest trust signals a trade business has.",
        ],
      },
      {
        heading: "What each state asks for",
        body: [
          "The rules depend on your trade as well as your state. This is what the official pages said when we checked in January 2027.",
        ],
        subsections: [
          {
            heading: "Queensland",
            body: [
              "The [QBCC’s advertising page](https://www.qbcc.qld.gov.au/running-your-business/advertising) lists social media pages among the places its rules apply. Show the name you are licensed under and your QBCC licence number. A trading name alone will most likely not comply. The page gives a maximum penalty of $6,044 for an individual and $30,222 for a company.",
              "Electrical contractors have a separate rule. They must show their registered name and contractor licence number, but [individual social posts are excused](https://www.worksafe.qld.gov.au/news-and-events/newsletters/esafe-newsletters/esafe-editions/esafe-electrical/2022-newsletters/july-2022/electrical-contractor-licence-details-in-advertising) if they link back to a website or page that clearly shows the details.",
            ],
          },
          {
            heading: "New South Wales",
            body: [
              "The NSW Government says the [licensee’s name and licence number must be shown in all advertising](https://www.nsw.gov.au/business-and-economy/running-a-business/advertising-laws-and-your-business/building-trade-advertisements), along with a business phone number. It covers residential building work over $5,000, and electrical, plumbing, gas and air conditioning work of any value. The page refers to internet advertising and does not single out social media, so assume your posts count.",
            ],
          },
          {
            heading: "Victoria",
            body: [
              "The clearest statement we found is a [2019 notice from the state’s building regulator](https://www.vba.vic.gov.au/news/news/2019/names-registration-numbers-required-for-all-advertising-and-offers-relating-to-domestic-building-work). It says registered practitioners who promote domestic building work must include their name and registration number in print and online advertising, including social media, and in written quotes.",
            ],
          },
          {
            heading: "South Australia",
            body: [
              "Consumer and Business Services says builders and tradespeople must, by law, [display their licence number on any advertising](https://www.cbs.sa.gov.au/news/avoid-a-rogue-tradie), including social media, websites and business cards.",
            ],
          },
          {
            heading: "Western Australia",
            body: [
              "Registered builders and painters must include their [registration number in advertisements](https://www.wa.gov.au/government/multi-step-guides/Information%20and%20obligations%20for%20registered%20building%20services%20providers/information-and-obligations-registered-builders), websites included, with a penalty of up to $25,000. Electrical contractors must show their EC number. Social media is not named on the pages we read, so the cautious approach is to include it.",
            ],
          },
          {
            heading: "Tasmania, the ACT and the Northern Territory",
            body: [
              "We did not find a clear public statement about social media for these. Ask your licensing body, and show your number anyway. It costs nothing.",
            ],
          },
        ],
        image: "/images/blog/tradie-licence-number-rules-by-state.webp",
        imageAlt:
          "Illustrated summary of licence number rules for tradie advertising in Queensland, NSW, Victoria, South Australia and Western Australia",
        imageCaption: "A quick summary for building trades. Check the rule for your own licence class.",
      },
      {
        heading: "Where to put your licence number",
        body: [
          "You do not want to type it by hand every time, because you will forget. Put it in the places that follow every post around.",
        ],
        list: [
          "Your bio or About section: licensed name, licence number, trade and service area",
          "Your cover photo: small, readable text in a corner",
          "A saved caption ending, so each post finishes with “Smith Plumbing Pty Ltd, Lic. 123456”",
          "Your photo template: a strip along the bottom with name, number and phone",
          "The last two seconds of every video, large enough to read on a phone",
          "Every paid ad, because people see it without visiting your page",
        ],
        subsections: [
          {
            heading: "If you are not licensed for the work",
            body: [
              "Do not hint that you are. In Queensland, an unlicensed person advertising building work has to state the limit, such as “Cannot perform building work valued in excess of $3,300”. If you run a handyman page, list the jobs you can legally do and leave the plumbing and electrical off it.",
            ],
          },
        ],
        image: "/images/blog/where-to-show-tradie-licence-number.webp",
        imageAlt:
          "Illustration of a tradie’s Facebook page showing four places for a licence number: cover photo, bio, photo strip and caption",
        imageCaption: "Set these up once and every post carries your details.",
      },
      {
        heading: "15 posts that win jobs, not just likes",
        body: [
          "Other tradies love a neat switchboard. Customers want to know whether you will turn up, what it costs and whether you clean up. Write for them.",
        ],
        subsections: [
          {
            heading: "From the job",
            body: [],
            list: [
              "Before and after, from the same spot in the same light",
              "The problem behind the wall, and how you fixed it",
              "A 20-second time-lapse of the messy part",
              "The site at 4 pm, swept and packed up",
              "A job that did not go to plan, and what you did about it",
            ],
          },
          {
            heading: "From the questions you get",
            body: [],
            list: [
              "What is included in your quote, line by line",
              "Why two quotes for the same job can be $2,000 apart",
              "Three signs a hot water system is on its way out",
              "What a homeowner can do safely, and what legally needs a licence",
              "How long a typical bathroom takes, and why",
            ],
          },
          {
            heading: "From your business",
            body: [],
            list: [
              "The apprentice’s first solo job, checked by the boss",
              "The suburbs you are working in this month",
              "A gap in the calendar next week",
              "The van, the tools and how you keep them secure",
              "How to check any tradie’s licence, including yours",
            ],
          },
        ],
      },
      {
        heading: "Before you post a customer’s home",
        body: [
          "It is your work, but it is their house. Ask before you post, and get the answer in writing. A text message is enough for most jobs. Something like: “Mind if we put photos of the new deck on our Facebook? No address or names.”",
          "Lawyers at Sprintlaw suggest making [consent specific](https://sprintlaw.com.au/articles/posting-pictures-without-consent-what-australian-businesses-need-to-know/): where the photo will appear, what it is for and how the person can withdraw it. They rate customers’ homes among the highest-risk places to photograph.",
        ],
        list: [
          "Crop out house numbers, number plates and street signs",
          "Look for family photos, mail, medication and calendars",
          "Turn off location tags, or tag the suburb only",
          "Never show alarm panels, key safes or how a lock works",
          "Wait until the job is finished if the house is sitting empty",
          "Keep people out of the shot unless they have agreed, children especially",
        ],
        image: "/images/blog/tradie-job-photo-check.webp",
        imageAlt:
          "Illustration of a tradie photographing a finished deck, with a checklist: ask first, hide the address, no people, suburb only",
        imageCaption: "Thirty seconds of checking saves an awkward phone call.",
      },
      {
        heading: "Claims that come back to bite",
        body: [
          "Australian Consumer Law covers a Facebook caption just as it covers a flyer. A few habits to drop:",
        ],
        list: [
          "“Cheapest in Brisbane”. You would need to be able to prove it.",
          "“From $99” when almost nobody pays $99. In NSW, building ads cannot state part of a price without the full price shown just as clearly.",
          "Photos of jobs you did not do. Using a supplier’s image is fine only if you say so.",
          "Gift cards for five-star reviews. The ACCC says any [incentive for a review](https://www.accc.gov.au/business/advertising-and-promotions/online-product-and-service-reviews) must be offered whether the review is good or bad, and must be disclosed.",
          "Naming a customer who has not paid. It feels good for an hour and can lead to a defamation claim.",
        ],
      },
      {
        heading: "A routine that fits around the tools",
        body: [
          "Take three photos on every job: before, during and after. Drop them into a shared album at smoko. On Friday, pick the best two jobs and schedule them for the next week with your saved caption ending. That is 20 minutes, and you never write a post from a ladder.",
          "Facebook is the sensible place to start, since local community groups are where people ask “Can anyone recommend a sparky?” Reply to messages the same day, even if it is only to say when you will call. When you can, add Instagram and post the same photos there.",
        ],
        subsections: [
          {
            heading: "Count quotes, not followers",
            body: [
              "Ask each caller where they found you and mark it on the job sheet. If you get two good jobs a month from your page, it is doing its work, even with 180 followers.",
            ],
          },
        ],
      },
      {
        heading: "Where to start",
        body: [
          "Tonight, add your licensed name and number to your bio and cover photo. Tomorrow, take three photos on site. By the end of the week you will have a page that is safer, clearer and more convincing than most of your competitors’.",
          "If you would rather stay on the tools, send us the photos and we will do the rest: editing, captions with your licence details built in, and scheduling. Have a look at our [social media for tradies and home services](/industries/home-services) or our [packages](/pricing), or [book a free consultation](/contact). If you do a lot of pre-sale work, share our guide to [what real estate agents can post](/blog/what-can-real-estate-agents-post-on-social-media) with the agents who send you jobs.",
          "This article is general information, not legal advice. Licence rules differ by trade and state, so confirm yours with your licensing body.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does every single Facebook post need my licence number?",
        answer:
          "It depends on your state and trade. Queensland electrical contractors can rely on a link to a page that shows the details. Other rules simply say all advertising. Adding it to a saved caption or photo strip covers you without extra work.",
      },
      {
        question: "Can I use my trading name instead of my licensed name?",
        answer:
          "In Queensland, a trading name must appear together with the name on the licence. NSW allows a registered business name in place of the licensee’s name. Check your own state before you print or post.",
      },
      {
        question: "Do cleaners, gardeners and painters need to show a licence?",
        answer:
          "Only if your state licenses the work you do. Cleaning and basic gardening usually need no trade licence, while painting is licensed or registered in some states. If you have no licence, show your ABN and insurance details instead.",
      },
      {
        question: "Can I post photos of a job without asking the customer?",
        answer:
          "Ask first, even if nobody is in the photo. Your contract may also cover it. A short written yes protects the relationship, and it is a good moment to ask for an honest review.",
      },
      {
        question: "What should a new tradie business post first?",
        answer:
          "Start with who you are, your licence details, the suburbs you cover and the jobs you want. Pin that post to the top of your page, then add one finished job each week.",
      },
    ],
    relatedServices: ["facebook-management", "social-media-content-creation", "social-media-account-management", "social-media-advertising"],
    image: "/images/blog/tradie-licence-number-social-media-cover.webp",
    imageAlt:
      "Illustration of a tradie in a hard hat beside a phone showing a job post with a licence badge, a ute and tools around them",
  },
  {
    slug: "what-can-beauty-salons-post-on-social-media",
    title: "What Can Beauty Salons Post on Social Media? Rules & Ideas",
    description:
      "What can beauty salons post on social media in Australia? 18 post ideas, plus the rules on client photos, injectables, skincare claims, music and gifted looks.",
    category: "australian-business-marketing",
    tags: ["Beauty marketing", "Salon Instagram", "Cosmetic injectables", "Client photos", "Post ideas"],
    published: "2027-01-02",
    readingMinutes: 9,
    primaryKeyword: "what can beauty salons post on social media",
    answer:
      "Beauty salons can post finished looks, treatment videos, team skills, prices and aftercare tips, with the client’s written consent for any photo of them. They cannot advertise prescription-only injectables to the public, even by nickname or hashtag. Skincare captions should describe how skin looks, not claim to treat a condition.",
    sections: [
      {
        heading: "Pretty feeds, overlooked rules",
        body: [
          "Beauty might be the easiest business in the country to photograph. Fresh colour, clean brows and a good set of nails almost post themselves. So salons post a lot, quickly, and usually between clients, which is how a caption that should have been checked ends up online.",
          "You do not need a lawyer beside the ring light. You need a good list of ideas and five or six rules you can remember. Here are both.",
        ],
      },
      {
        heading: "18 post ideas for salons, by what they achieve",
        body: ["Pick two from each group and you have a fortnight of posts."],
        subsections: [
          {
            heading: "Show your skill",
            body: [],
            list: [
              "A colour correction from start to finish, sped up to 30 seconds",
              "One brow shape on three different faces",
              "The detail shot: a nail edge, a blend line, a clean fade",
              "A mistake you often fix from home kits, with no client shown",
              "The same cut styled for work and for a wedding",
              "A junior’s progress over six months",
            ],
          },
          {
            heading: "Remove a worry",
            body: [],
            list: [
              "What a patch test is, and why you insist on one",
              "How long the appointment really takes",
              "What to do if you do not like your colour",
              "How you clean tools between clients",
              "Which treatments to avoid before a beach holiday",
              "Your full price list, with what changes the price",
            ],
          },
          {
            heading: "Fill the book",
            body: [],
            list: [
              "Two openings this Thursday, with the booking link",
              "A reminder to book eight weeks before the formal",
              "A quiet-hour appointment for clients who find salons overwhelming",
              "Aftercare for the service you did most this week",
              "A new team member’s opening price, with an end date",
              "Gift voucher details before Mother’s Day",
            ],
          },
        ],
        image: "/images/blog/beauty-salon-post-ideas.webp",
        imageAlt:
          "Illustration of four beauty salon post ideas: finished nails, aftercare tips, clear prices and last-minute appointments",
        imageCaption: "Skill, reassurance and a reason to book. Mix all three.",
      },
      {
        heading: "Client photos: a quick yes is not enough",
        body: [
          "Most clients are happy to be photographed. Some agree because they are in your chair with wet hair and it feels rude to refuse. Make it easy to say no, and get the yes in writing.",
        ],
        list: [
          "Ask before the service, not after, when they feel they owe you something",
          "Say where it will go: Instagram, TikTok, your website, paid ads",
          "Offer a hands-only or back-of-head option",
          "Ask whether they want to be tagged",
          "Tell them how to have the photo removed, and remove it quickly",
          "For anyone under 18, ask a parent or guardian",
        ],
        subsections: [
          {
            heading: "Keep before-and-afters honest",
            body: [
              "Use the same light, angle and distance. A filter on the “after” photo is no longer styling, it is a claim about your work that is not true, and misleading advertising is covered by Australian Consumer Law. If a look took three appointments, say three.",
            ],
          },
        ],
        image: "/images/blog/beauty-client-photo-consent.webp",
        imageAlt:
          "Illustrated client photo consent card for a beauty salon with choices for Instagram, website, paid ads, tagging and hands only",
        imageCaption: "A card like this at check-in takes ten seconds to fill in.",
      },
      {
        heading: "Can a salon advertise Botox or anti-wrinkle injections?",
        body: [
          "Not to the public. Products such as Botox are prescription-only medicines, and advertising those to consumers is against the law in Australia. Many salons know the brand name is off limits but believe a softer phrase is allowed. That changed in 2024.",
        ],
        subsections: [
          {
            heading: "Nicknames and hashtags count",
            body: [
              "The Therapeutic Goods Administration’s [questions and answers on cosmetic injections](https://www.tga.gov.au/sites/default/files/2024-04/advertising-health-services-cosmetic-injections-faqs.pdf) say that phrases such as “wrinkle reducing injections” and “dermal fillers” are not acceptable where people would read them as promoting a prescription-only product. Acronyms, abbreviations and hashtags are included.",
              "The TGA does not publish a list of approved words. It suggests talking about the consultation instead of the product, and it says old posts must comply too. So “Book a consultation with our registered nurse to talk about your concerns” is a far better direction than a syringe emoji and a price per unit.",
            ],
          },
          {
            heading: "You rent a room to an injector. Is it your problem?",
            body: [
              "If the promotion is on your salon’s page, treat it as your advertising. Agree in writing that your nurse or doctor will not send you content that names or hints at a product, and check the posts you share or are tagged in.",
            ],
          },
          {
            heading: "Extra rules for cosmetic procedures",
            body: [
              "Since 2 September 2025, Ahpra’s [cosmetic procedure advertising guidelines](https://www.ahpra.gov.au/Resources/Cosmetic-surgery-hub/Cosmetic-procedure-advertising-guidelines) have covered higher-risk treatments such as injectables and thread lifts. A legal summary notes that they apply to [businesses as well as practitioners](https://bnlaw.com.au/knowledge-hub/insights/no-filters-advertising-and-performance-guidelines-for-non-surgical-cosmetic-procedures). Testimonials, including from influencers, are banned. Filters, “lifestyle” images and anything aimed at people under 18 are out as well.",
            ],
          },
        ],
        image: "/images/blog/beauty-caption-wording-examples.webp",
        imageAlt:
          "Illustration of beauty caption swaps: clears acne becomes helps skin look clearer, and anti-wrinkle special becomes book a consultation",
        imageCaption: "Describe the look or the consultation, not a cure or a product you cannot advertise.",
      },
      {
        heading: "Skincare captions: looks versus treats",
        body: [
          "A facial oil is a cosmetic. Say that it treats eczema and the law may see it as a therapeutic good, which has to meet a different set of requirements. The TGA’s [guide to cosmetics and therapeutic goods](https://www.tga.gov.au/resources/guidance/determining-if-your-product-cosmetic-or-therapeutic-good) turns on the claims you make, along with the ingredients and how a product is used.",
          "A simple test is whether your sentence is about how skin looks or about what happens inside the body.",
        ],
        list: [
          "“Helps skin look firm” describes appearance. “Improves skin’s internal structure” claims a change in the body.",
          "“Smooths the look of fine lines” is a cosmetic claim. “Stimulates collagen to repair skin” is not.",
          "“Leaves skin feeling calm” is usually safer than “treats rosacea”.",
          "Repeating a supplier’s caption does not protect you. Once it is on your page, it is your claim.",
        ],
      },
      {
        heading: "Music, gifts and giveaways",
        body: ["Three small habits that cause outsized problems."],
        subsections: [
          {
            heading: "Trending audio",
            body: [
              "Popular songs on Instagram are generally licensed for personal posts, so [business accounts see a smaller, royalty-free library](https://www.soundstripe.com/blogs/instagram-music-library). Switching to a personal account to get the songs back does not make your salon’s video personal. Your in-salon music licence is a separate matter, so do not assume it covers videos. Use the business library, or record the real sound of the salon.",
            ],
          },
          {
            heading: "Free treatments for influencers",
            body: [
              "If someone receives a free set of lashes and posts about it, that needs to be clear to the people watching. In March 2026 the ACCC announced that [PhotobookShop had paid $39,600 in penalties](https://www.accc.gov.au/media-release/photobookshop-pays-penalties-for-influencer-reviews) after influencers were allegedly told not to mention they had been given free products. Ask for a plain “gifted” or “ad” label at the start of the caption.",
            ],
          },
          {
            heading: "Reviews for a discount",
            body: [
              "Ask every client for an honest review, not only the happy ones. Do not trade money off for five stars. If someone leaves a poor review, reply kindly and fix what you can. Our article on [handling comments on your page](/blog/who-is-responsible-for-comments-on-your-facebook-page) has wording you can adapt.",
            ],
          },
        ],
      },
      {
        heading: "A week of posts from a normal week of work",
        body: ["You do not need a content day. You need one person, one phone stand and a tidy corner with good light."],
        list: [
          "Tuesday: one finished look, with the service, time and price in the caption",
          "Thursday: openings for the weekend, in stories and in the feed",
          "Saturday: a short process video filmed that morning",
          "Sunday: one client question answered, face to camera",
        ],
        subsections: [
          {
            heading: "Make the next step obvious",
            body: [
              "Put your booking link in your bio, your suburb in your profile name, and “Book through the link in our bio” at the end of posts. A new client should be able to get from a photo they like to a confirmed appointment in under a minute. Try it yourself, on someone else’s phone.",
            ],
          },
        ],
      },
      {
        heading: "Where to start",
        body: [
          "Search your own page tonight for injectable terms, hashtags and price lists, and remove what you find, including old posts and highlights. Then print a consent card and photograph your next three clients who say yes.",
          "If the posting side never gets done, we can take it over: planning, editing Reels, writing captions and keeping your booking links working, with your approval on everything. See our [social media management for beauty businesses](/industries/beauty) and [Instagram management](/services/instagram-management), or [book a free consultation](/contact). Clinics with registered practitioners should also read [what dentists can post](/blog/what-can-dentists-post-on-social-media), because the rules on reviews are similar.",
          "This article is general information, not legal advice. Check current TGA and Ahpra guidance before advertising any cosmetic treatment.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can beauty salons post before-and-after photos?",
        answer:
          "Yes, for services such as hair, brows, nails and facials, with the client’s written consent and no filters. Higher-risk cosmetic procedures have stricter rules, and a photo that obviously shows the result of a prescription-only injectable is likely to be unlawful advertising.",
      },
      {
        question: "Can I use the word Botox on Instagram if I only offer information?",
        answer:
          "It is risky. On a business page that offers the service, naming the product is likely to be seen as promoting it. The TGA’s advice is to focus on the consultation. Get legal advice before publishing anything that names a prescription medicine.",
      },
      {
        question: "Do I need a client’s permission if their face is not showing?",
        answer:
          "Ask anyway. Tattoos, jewellery and hair can identify someone, and a client may simply not want to be online. A hands-only photo with a written yes is a good option.",
      },
      {
        question: "Can I use any song in my salon’s Reels?",
        answer:
          "No. Popular tracks are usually licensed for personal use only. Stick to the music your business account offers, or buy a track with a licence that covers commercial social media use.",
      },
      {
        question: "How often should a beauty salon post?",
        answer:
          "Three or four good posts a week, plus stories when you have openings, is a realistic start for most salons. If quality drops, post less. Two clear photos beat seven rushed ones.",
      },
    ],
    relatedServices: ["instagram-management", "tiktok-management", "social-media-content-creation", "community-management"],
    image: "/images/blog/beauty-salon-social-media-cover.webp",
    imageAlt:
      "Illustration of a salon mirror and a phone showing a manicure post, with a hair dryer, nail polish and lipstick around them",
  },
  {
    slug: "what-can-childcare-centres-post-on-social-media",
    title: "What Childcare Centres Can Post on Social Media: 2027 Guide",
    description:
      "What can childcare centres post on social media? 20 post ideas that need no child’s face, the 2026 device and photo rules, and how to ask families properly.",
    category: "australian-business-marketing",
    tags: ["Childcare marketing", "Early learning", "Photo consent", "Post ideas", "Facebook"],
    published: "2027-01-02",
    readingMinutes: 9,
    primaryKeyword: "what can childcare centres post on social media",
    answer:
      "Childcare centres can post about their educators, learning spaces, menus, routines, vacancies and open days without showing a single child. If a child is in the photo, get written consent from the family for that specific use, and take, store and upload the image only on a device supplied by your service.",
    sections: [
      {
        heading: "The problem with posting about children",
        body: [
          "A parent looking for care will almost always check your Facebook or Instagram before booking a tour. They want to see who will look after their child and what a normal Tuesday looks like. The easiest way to show that used to be a photo of smiling children, and that is now the post that needs the most thought.",
          "The good news is that most of what parents want to know does not involve a child’s face. This guide covers what you can share freely, what the current rules say about photos and devices, and how to turn a quiet page into tour bookings.",
        ],
      },
      {
        heading: "20 childcare social media post ideas with no children’s faces",
        body: [
          "Use these as a menu. Ten of them will fill a month at two or three posts a week.",
        ],
        subsections: [
          {
            heading: "Your people",
            body: [],
            list: [
              "An educator introduction: their room, their training and what they love teaching",
              "The cook preparing today’s lunch, with the recipe in the caption",
              "A work anniversary for a long-serving team member",
              "What a room leader does before the doors open",
              "A training day, and one thing it will change in the rooms",
            ],
          },
          {
            heading: "Your spaces and routines",
            body: [],
            list: [
              "A walk through an empty room, filmed before opening",
              "The morning drop-off routine, step by step",
              "How rest time works for children who do not sleep",
              "This week’s menu, and how you handle allergies",
              "The garden, the mud kitchen or the worm farm",
            ],
          },
          {
            heading: "Learning, explained for parents",
            body: [],
            list: [
              "What children learn from water play, in three sentences",
              "An artwork or block tower, photographed without names",
              "Five picture books the kindergarten room keeps asking for",
              "An activity to try at home with things from the kitchen",
              "How you support children starting school next year",
            ],
          },
          {
            heading: "Practical posts that bring enquiries",
            body: [],
            list: [
              "Vacancies by age group and day",
              "Open day date, time, parking and what to bring",
              "What happens on a tour, and how long it takes",
              "The questions parents ask most, answered one at a time",
              "A job ad that is honest about hours, ratios and support",
            ],
          },
        ],
        image: "/images/blog/childcare-post-ideas-without-faces.webp",
        imageAlt:
          "Illustration of four childcare social media post ideas without children’s faces: meet the educator, tour the room, today’s menu and children’s artwork",
        imageCaption: "Four posts that show what your centre is like without showing a child.",
      },
      {
        heading: "What the 2026 rules mean for photos",
        body: [
          "The rules on devices and images changed in 2026, and older advice you find online may be out of date. Changes to the National Law took effect on 27 February 2026 in most of Australia, and [Western Australia’s version followed on 1 November 2026](https://braig.com.au/2026/10/22/wa-child-safety-reforms-commence-1-november-2026-what-every-childcare-service-needs-to-know/). New South Wales has some provisions of its own, so check with your state regulator.",
        ],
        subsections: [
          {
            heading: "Only service devices for images of children",
            body: [
              "In a centre-based service, images and videos of children may be taken, stored or sent only on devices supplied by the service. Personal phones are out, even where a staff member has approval to carry one. [ACECQA’s page on safe use of devices](https://www.acecqa.gov.au/national-quality-framework/child-safety/national-model-code-taking-images-early-childhood-education-and-care) links to the information sheets.",
              "ACECQA’s guidance counts uploading to social media as transmitting an image. So an educator who takes a photo on the centre tablet, sends it to their own phone and posts it from there has a problem, even if the photo itself is lovely.",
            ],
          },
          {
            heading: "Is a marketing photo allowed at all?",
            body: [
              "This is the question to put to your regulator. Service devices are meant to be used for providing education and care, and the national guidance we read does not directly say how that applies to promotional photos. Until you have an answer in writing, treat photos of children for marketing as the exception, and build your page on the ideas above.",
            ],
          },
          {
            heading: "Your policy has to cover it",
            body: [
              "Services must have a policy on digital technologies that covers taking, using, storing and destroying images of children, and how parents authorise them. Your social media routine should match that document. If whoever runs your page has never read it, start there.",
            ],
          },
        ],
      },
      {
        heading: "How to get consent that means something",
        body: [
          "A tick box in the enrolment pack that says “photos may be used for promotion” is weak. Parents sign it among twenty other forms and forget it. ACECQA’s [NQF Online Safety Guide](https://www.acecqa.gov.au/sites/default/files/2026-04/NQF%20Online%20Safety%20Guide_March%202026.pdf) describes valid consent as informed, voluntary, current and specific, and the privacy regulator’s [guidance on posting photos and videos](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/handling-personal-information/posting-photos-and-videos) recommends explaining the intended use and audience in as much detail as you can.",
          "Ask separately for each of these, so a family can say yes to one and no to the next:",
        ],
        list: [
          "The private parent app or portal",
          "Displays inside the centre",
          "Your website",
          "Public Facebook and Instagram posts",
          "Paid advertising",
        ],
        subsections: [
          {
            heading: "Make it easy to change their mind",
            body: [
              "Tell families how to withdraw consent, and who to tell. Keep a current list that the person posting can check in under a minute. Be honest that you can delete a post, but you cannot recall a copy someone has already saved.",
            ],
          },
          {
            heading: "Ask the child too",
            body: [
              "Even a three-year-old can tell you they do not want a photo taken. National guidance encourages educators to ask children, explain why and respect the answer. It is also a nice thing to post about.",
            ],
          },
          {
            heading: "Know who must never appear",
            body: [
              "Some children should not be online at all, such as those involved in child protection or family court matters, or whose family is escaping violence. The person who runs your page needs to know there is a no-photo list, without being told why a child is on it.",
            ],
          },
        ],
        image: "/images/blog/childcare-photo-consent-checklist.webp",
        imageAlt:
          "Illustrated childcare photo consent form with separate choices for the parent app, centre displays, website, public social media and paid ads",
        imageCaption: "Separate choices give families real control. One box for everything does not.",
      },
      {
        heading: "Check the background before you post",
        body: [
          "A child can be identified without a face. Before anything goes live, have a second person look for these details:",
        ],
        list: [
          "Name labels on hats, bags, lockers and artwork",
          "Sign-in sheets, allergy charts and whiteboards",
          "Reflections in windows, mirrors and screens",
          "Location data saved in the image file",
          "A tagged park or excursion spot while the group is still there",
          "School logos on an older sibling’s uniform",
        ],
      },
      {
        heading: "Advertising claims that need care",
        body: [
          "Photos get most of the attention, but the words matter as well. Two areas catch centres out.",
        ],
        subsections: [
          {
            heading: "Gifts and giveaways for enrolling",
            body: [
              "If families at your centre receive the Child Care Subsidy, you cannot offer cash, vouchers, gift cards, tablets or similar gifts to win an enrolment. That also covers rewards for current families who refer a friend. Discounted fees, free trial visits and low-value branded items are treated differently. Read the Department of Education’s page on [how to advertise your service](https://www.education.gov.au/early-childhood/providers/howto/advertising) before you plan a promotion.",
            ],
          },
          {
            heading: "Your quality rating",
            body: [
              "A good rating is worth sharing, but quote it exactly. Giving false or misleading information about a National Quality Standard rating is an offence. ACECQA supplies [official rating logos](https://www.acecqa.gov.au/assessment/promote-your-rating) you can request. Avoid lines such as “the best centre in Ballarat” unless you can prove them.",
            ],
          },
        ],
      },
      {
        heading: "A weekly plan one person can manage",
        body: [
          "Three posts a week is plenty for a single centre. Film and photograph everything in one 45-minute block before opening, when the rooms are empty and tidy.",
        ],
        list: [
          "Monday: something practical, such as the menu, a vacancy or a date for the diary",
          "Wednesday: learning explained, with a photo of the activity set up and nobody in it",
          "Friday: a person, such as an educator, the cook or a local visitor",
        ],
        subsections: [
          {
            heading: "Where to post",
            body: [
              "Facebook is usually the first choice, because local parents ask for recommendations in community groups and then look at your page. Instagram suits centres with strong visual spaces. If you have time for only one, do one well. Our guide to [how often businesses should post](/blog/how-often-should-businesses-post-on-social-media) explains how to find a pace you can keep.",
            ],
          },
          {
            heading: "Plan for the questions underneath",
            body: [
              "A vacancy post will attract comments about fees, waitlists and sometimes a complaint. Decide who answers and how fast. Your centre can also be held responsible for what other people write there, so read [who is responsible for comments on your page](/blog/who-is-responsible-for-comments-on-your-facebook-page) and set a simple comment policy.",
            ],
          },
        ],
        image: "/images/blog/childcare-weekly-posting-plan.webp",
        imageAlt:
          "Illustrated weekly posting plan for a childcare centre: Monday practical news, Wednesday learning explained, Friday meet a person",
        imageCaption: "A three-post week, prepared in one session before the doors open.",
      },
      {
        heading: "Turn followers into tour bookings",
        body: [
          "Likes from other centres do not fill places. Put a booking link or phone number in your profile, pin your next open day to the top of the page, and end practical posts with one clear step: “Message us TOUR and we will send you three times.”",
          "Then count what matters. Ask every family on a tour how they found you, and write it down. After a term, you will know whether the menu posts or the educator introductions bring people through the gate.",
        ],
      },
      {
        heading: "Where to start this week",
        body: [
          "You do not need a big content plan or a single photo of a child. Pick one educator, one empty room and one vacancy, and you have a week of useful posts. Check your consent forms and digital policy while you are at it, because that work protects you long after the posts are forgotten.",
          "If nobody at your centre has time, we can plan the month, write the captions, design the graphics and schedule everything, with your team approving each post. See our [content creation service](/services/social-media-content-creation) and how we work with [education and training providers](/industries/education), or [book a free consultation](/contact) and bring your current page. If you also provide disability supports, our guide to [what NDIS providers can post](/blog/what-can-ndis-providers-post-on-social-media) covers a similar set of questions.",
          "This article is general information, not legal advice. Rules differ between states and change often, so confirm the details with your regulatory authority.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a childcare centre post photos of children on Facebook?",
        answer:
          "There is no blanket national ban that we could find, but there are strict conditions. You need written family consent for that use, images may be handled only on service-supplied devices, and your service policy must cover it. Ask your state regulator how the rules apply to promotional photos.",
      },
      {
        question: "Can educators take photos of children on their own phones?",
        answer:
          "No. In centre-based services, personal devices must not be used to take, store or send images of children, even if the staff member has approval to carry the phone for another reason.",
      },
      {
        question: "Is it enough to blur a child’s face or cover it with an emoji?",
        answer:
          "Not always. A name label, a distinctive hat or a tagged location can still identify a child. It is safer to photograph the activity, hands or artwork, and to ask the family first if a child is in the frame.",
      },
      {
        question: "Can we ask parents to leave a review or share our posts?",
        answer:
          "You can invite honest reviews from families. Do not offer a reward for a positive one, and do not offer gifts for referrals, because inducement rules apply to services with Child Care Subsidy families.",
      },
      {
        question: "What should a new childcare centre post first?",
        answer:
          "Start with an introduction to the director, a walk through the empty rooms, your opening date, the age groups you take and how to book a tour. Pin the tour post to the top of your page.",
      },
    ],
    relatedServices: ["social-media-content-creation", "facebook-management", "instagram-management", "community-management"],
    image: "/images/blog/childcare-centre-social-media-cover.webp",
    imageAlt:
      "Illustration of a childcare centre beside a phone showing a social media post of building blocks, with paint, pencils and a sun around it",
  },
  {
    slug: "who-is-responsible-for-comments-on-your-facebook-page",
    title: "Who Is Responsible for Comments on Your Facebook Page?",
    description:
      "In Australia, your business can be responsible for what others write on its Facebook Page. What the law says, which comments to remove, and a policy to copy.",
    category: "facebook-marketing",
    tags: ["Facebook Page", "Comment moderation", "Community management", "Negative comments", "Comment policy"],
    published: "2027-01-02",
    readingMinutes: 9,
    primaryKeyword: "who is responsible for comments on a business Facebook page",
    answer:
      "In Australia, your business can be responsible for comments that other people leave on its Facebook Page. The ACCC says businesses are responsible for false or misleading comments on their pages, and page owners can also be drawn into defamation claims. Check comments regularly, publish clear rules and act quickly on complaints.",
    sections: [
      {
        heading: "“But we didn’t write it”",
        body: [
          "A customer comments on your latest post that your product cured their back pain. Someone else writes that the café down the road uses expired meat. You wrote neither, so it feels like neither is your problem.",
          "Both can be. Your page belongs to your business, you invited people to talk there, and you have the button that removes a comment. This guide explains where the responsibility comes from, which comments to remove, which to leave alone, and how to set things up so it takes minutes a day.",
        ],
      },
      {
        heading: "What Australian law says about other people’s comments",
        body: [
          "Two separate areas of law matter for most small businesses. They work differently, so it helps to keep them apart.",
        ],
        subsections: [
          {
            heading: "Consumer law: false or misleading comments",
            body: [
              "The ACCC’s [social media guidance](https://www.accc.gov.au/business/advertising-and-promotions/social-media-promotions) says businesses are responsible for comments and posts that others make on their pages if those are false or likely to mislead. That includes praise. If a follower claims your supplement treats anxiety and you leave it there, the claim sits under your name. Health practices have an even stricter rule on [patient reviews](/blog/what-can-dentists-post-on-social-media).",
              "The ACCC suggests setting clear rules, blocking people who break them, and removing or responding to misleading posts. A reply has to be strong enough to correct the false impression, so it says removing the comment is usually safer.",
            ],
          },
          {
            heading: "Defamation: comments that harm someone’s reputation",
            body: [
              "In 2021 the High Court decided [Fairfax Media Publications v Voller](https://www.hcourt.gov.au/cases-and-judgments/judgments/judgments-2000-current/fairfax-media-publications-pty-ltd-v-voller). It held that media companies were publishers of the comments readers left on their Facebook pages, because running the pages encouraged and helped those comments. They did not need to have written the comments, or known about them.",
              "The case was about large media companies, but the reasoning drew attention from anyone who runs a page. Several governments have since changed the law to give page owners a clearer way to protect themselves.",
            ],
          },
          {
            heading: "The seven-day defence, and where it applies",
            body: [
              "New South Wales, the ACT, Victoria, Tasmania, the Northern Territory and Queensland now have a defence for people who host comments but did not write them. The [NSW Government’s summary](https://www.nsw.gov.au/media-releases/landmark-laws-to-protect-people-caught-up-digital-defamation) gives a parent running a school Facebook page as an example. In broad terms, you need an easy way for people to complain, and you need to take reasonable steps, such as removing the comment, within seven days of a complaint.",
              "South Australia did not adopt this defence, and a Western Australian bill had not passed when this [state-by-state comparison](https://harrisdefamation.com.au/articles/defamation-law-by-state) was last reviewed. If you trade nationally, the sensible approach is to act well inside seven days everywhere.",
            ],
          },
        ],
        image: "/images/blog/facebook-comment-law-australia.webp",
        imageAlt:
          "Illustration comparing two risks from Facebook comments in Australia: misleading claims under consumer law and harm to reputation under defamation law",
        imageCaption: "Two different risks. One habit, checking your comments, helps with both.",
      },
      {
        heading: "Which comments should you remove, and which should stay?",
        body: [
          "Many owners delete whatever stings and leave whatever flatters. That is often the wrong way round. Sort each comment into one of three groups.",
        ],
        subsections: [
          {
            heading: "Remove it",
            body: [],
            list: [
              "False claims about what your product or service does, even kind ones",
              "Accusations about a named person or a competitor",
              "Threats, hate speech and harassment",
              "Someone’s phone number, address or health details",
              "Scams, fake giveaways and accounts pretending to be you",
            ],
          },
          {
            heading: "Reply to it",
            body: [],
            list: [
              "A genuine complaint about your service, price or wait time",
              "A question you have already answered ten times",
              "An honest mistake, such as the wrong opening hours",
            ],
          },
          {
            heading: "Leave it alone",
            body: [],
            list: [
              "A fair opinion you happen to dislike",
              "Mild sarcasm with no claim in it",
              "Two regulars chatting politely",
            ],
          },
        ],
        image: "/images/blog/remove-reply-or-leave-facebook-comments.webp",
        imageAlt:
          "Illustrated decision guide for business Facebook comments: remove false claims and abuse, reply to genuine complaints, leave fair opinions",
        imageCaption: "Ask what the comment does, not how it makes you feel.",
      },
      {
        heading: "Can you delete negative comments?",
        body: [
          "You control your page, so in most cases you can remove a comment. Whether you should depends on why. Removing abuse is good housekeeping. Quietly removing every genuine bad experience is different, because it gives customers a false picture.",
          "The ACCC is direct about reviews: a business can [mislead consumers by removing or editing genuine negative ones](https://www.accc.gov.au/business/advertising-and-promotions/online-product-and-service-reviews). Apply the same thinking to comments about a customer’s experience. If it is real and not abusive, answer it.",
        ],
        subsections: [
          {
            heading: "Hiding is not the same as deleting",
            body: [
              "When you hide a comment on a Facebook Page, [the person who wrote it and their friends can usually still see it](https://napoleoncat.com/blog/how-to-hide-comments-on-facebook/). That makes hiding useful for spam or a heated moment. It is a poor choice for a false claim about a person, because some people can still read it. Take a dated screenshot for your records, then delete it.",
            ],
          },
          {
            heading: "A reply you can adapt",
            body: [
              "“Hi Jo, I’m sorry Saturday’s delivery was late and that nobody called you. That is not how we want to work. I’ve sent you a message so I can sort it out today. Priya, store manager.” It names the problem, takes responsibility, moves the details to a private message and is signed by a person.",
            ],
          },
        ],
      },
      {
        heading: "A comment policy you can copy",
        body: [
          "A short policy tells people what to expect and makes your decisions look fair, because they are. Pin it to your page or put it on your website and link to it.",
          "“We welcome questions, feedback and honest opinions, including critical ones. We remove comments that are abusive, false or misleading, that make accusations about a person, or that share private information or spam. We may block people who keep breaking these rules. We check this page on business days. If a comment here concerns you, email [your address] and we will look at it promptly.”",
          "The last line matters. It gives people a simple way to complain, which the newer defamation defence relies on. Law firm Maddocks, in a [summary for businesses](https://www.maddocks.com.au/insights/defamation-laws-changed-this-month-four-things-that-every-business-with-an-online-presence-should-know-part-4), says an email address, a direct message address or a web page can serve as the complaints channel. Just make sure somebody reads that inbox.",
        ],
      },
      {
        heading: "Set up your page so there is less to clean up",
        body: [
          "Ten minutes in your settings will remove much of the work. Menu names change, so look for these options in your Page’s settings.",
        ],
        list: [
          "Blocked words: Facebook can automatically hide comments that contain words you choose. The [Victorian Government’s moderation guide](https://www.vic.gov.au/victorian-government-social-media-operational-guidelines/moderation-tools) puts the limit at 1,000 words, phrases or emojis.",
          "Profanity filter: turn it on, then check now and then for harmless comments it has caught.",
          "Who can comment: you can limit this on an individual post if a topic is likely to turn ugly.",
          "Notifications: send them to a shared inbox or to two people, not to one person’s phone.",
          "Access: check who can moderate your page, and remove former staff and old agencies.",
        ],
        subsections: [
          {
            heading: "Do not forget your ads",
            body: [
              "Comments under ads are easy to miss because the ad may not appear on your page. Strangers see it, and strangers are blunter than followers. Check active ads every day they run.",
            ],
          },
        ],
      },
      {
        heading: "A ten-minute daily routine",
        body: [
          "You do not need to watch your page all day. In 2012 an ACCC commissioner said large companies should pick up misleading comments within about 24 hours, and that it was [hard to give small businesses a rule of thumb](https://www.smartcompany.com.au/business-advice/accc-to-gives-smes-more-time-to-remove-false-and-misleading-comments-on-facebook/). That is old and informal, but once each business day is a reasonable habit.",
        ],
        list: [
          "Check: new comments on posts, ads and reviews, plus messages",
          "Sort: remove, reply or leave",
          "Record: screenshot anything you remove, with the date and reason",
          "Pass on: send legal threats, injuries and media questions to one named person",
        ],
        image: "/images/blog/daily-facebook-comment-routine.webp",
        imageAlt:
          "Illustrated four-step daily routine for moderating a business Facebook page: check, sort, record and pass on",
        imageCaption: "Four steps, about ten minutes, once each business day.",
        subsections: [
          {
            heading: "When to get legal advice",
            body: [
              "Call a lawyer if you receive a concerns notice or a letter about defamation, if a comment accuses someone of a crime, or if a person threatens to sue. Save everything first, and do not argue in the thread.",
            ],
          },
        ],
      },
      {
        heading: "What if an agency runs your page?",
        body: [
          "Hiring help does not hand over the responsibility, because the page is still yours. What it can do is make sure someone is looking. Ask any agency these questions before you sign:",
        ],
        list: [
          "Which days and hours do you check comments, including under ads?",
          "What will you remove without asking us, and what will you send to us first?",
          "How quickly will you tell us about a serious complaint?",
          "Do you keep a record of what was removed and why?",
        ],
        subsections: [
          {
            heading: "How we handle it",
            body: [
              "Our [community management service](/services/community-management) starts with approved answers, a moderation policy and a clear list of what comes straight to you. We do not delete genuine criticism because it is uncomfortable. It can sit alongside full [Facebook management](/services/facebook-management), and our guide to [choosing an agency](/blog/how-to-choose-a-social-media-management-agency) has more questions worth asking.",
            ],
          },
        ],
      },
      {
        heading: "The short version",
        body: [
          "You are not expected to control what people think. You are expected to look after the place where they say it. Publish a short policy, check once a day, remove what is false or harmful, answer what is fair, and keep a record. If your page involves children or vulnerable people, take extra care with names and photos in the comments too, as our [childcare social media guide](/blog/what-can-childcare-centres-post-on-social-media) explains.",
          "If comments are piling up, [book a free consultation](/contact) and show us your page. We will talk through what needs attention first. This article is general information, not legal advice, and the law differs between states.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I be sued for a comment someone else wrote on my Facebook Page?",
        answer:
          "It is possible. The High Court has held that page owners can be publishers of other people’s comments. Six states and territories now have a defence for hosts who offer a way to complain and act within seven days. Get legal advice if someone makes a claim.",
      },
      {
        question: "Should I turn off comments on my business page?",
        answer:
          "Usually not for every post. Comments bring questions and sales, and closing them makes a page feel cold. Limiting comments on one sensitive post is a better use of the setting.",
      },
      {
        question: "How quickly should I remove a harmful comment?",
        answer:
          "As soon as you see it or someone tells you about it. The newer defamation defence uses a seven-day limit after a complaint, but that is an outer limit, not a target.",
      },
      {
        question: "Does this apply to Instagram, TikTok and LinkedIn as well?",
        answer:
          "The same principles do. Consumer and defamation law are not limited to Facebook, so use one comment policy and one routine across every account you run.",
      },
      {
        question: "Can I block someone from my business Facebook Page?",
        answer:
          "Yes. The ACCC suggests blocking users who break your posting rules. Keep a screenshot of what they wrote, and avoid blocking someone only because they left honest negative feedback.",
      },
    ],
    relatedServices: ["community-management", "facebook-management", "social-media-account-management", "social-media-management"],
    image: "/images/blog/facebook-page-comments-responsibility-cover.webp",
    imageAlt:
      "Illustration of a business owner’s laptop with comment bubbles around it, one ticked, one flagged and one held by a shield",
  },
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
    updated: "2027-01-02",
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
          "If you employ Ahpra-registered practitioners, health advertising rules apply as well, including limits on testimonials. Our guide to [what dentists can post](/blog/what-can-dentists-post-on-social-media) explains those limits with examples.",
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
          "Reply quickly as well. Someone looking for support may message several providers at once. Move personal details out of public comments and into a private channel straight away. Our guide to [looking after the comments on your page](/blog/who-is-responsible-for-comments-on-your-facebook-page) includes a policy you can copy.",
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
    updated: "2027-01-02",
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
        subsections: [
          {
            heading: "Why the comments question matters",
            body: [
              "Your business can be held responsible for what other people write under your posts, whoever runs the page. See [who is responsible for Facebook comments](/blog/who-is-responsible-for-comments-on-your-facebook-page) before you agree on who does what.",
            ],
          },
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
    updated: "2027-01-02",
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
          "Content pillars are the recurring themes your business talks about. They keep your feed balanced and make idea generation easier. Some sectors need extra care with photos and claims, as our guides for [NDIS providers](/blog/what-can-ndis-providers-post-on-social-media), [childcare centres](/blog/what-can-childcare-centres-post-on-social-media), [real estate agents](/blog/what-can-real-estate-agents-post-on-social-media) and [beauty salons](/blog/what-can-beauty-salons-post-on-social-media) show. A common set looks like this:",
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
    updated: "2027-01-02",
    readingMinutes: 6,
    primaryKeyword: "how often should businesses post on social media",
    answer:
      "Most businesses should post consistently rather than constantly: a sustainable starting point is three to five feed posts a week on your main platform, with stories or short videos in between. The right frequency depends on the platform, your audience and how much quality content you can produce.",
    sections: [
      {
        heading: "Consistency beats volume",
        body: [
          "Platforms reward accounts that post regularly and content that people engage with. Posting every day with weak content can hurt more than it helps, because low engagement tells the algorithm your content is not worth showing. A steady rhythm of useful posts builds better results over time. If you are short of ideas, our guides for [tradies](/blog/do-tradies-need-licence-number-on-social-media) and [salons](/blog/what-can-beauty-salons-post-on-social-media) list posts you can copy.",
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
