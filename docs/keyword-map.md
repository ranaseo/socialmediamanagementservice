# Keyword-to-page map

One primary keyword per page. Full titles and meta descriptions are in `keyword-map.csv` (open in Excel or Google Sheets) and in the data files under `src/data/`.

| URL | Primary keyword | Secondary keywords | Intent |
|---|---|---|---|
| / | social media management service | social media management services; social media management Australia; social media management agency Australia | Commercial (brand + category) |
| /services | social media services | social media management company | Commercial (hub) |
| /industries | social media management by industry |  | Navigational hub |
| /pricing | social media marketing packages | how much does social media management cost; affordable social media management | Commercial / transactional |
| /about | Australian social media management agency | social media manager Australia | Navigational / trust |
| /process | social media management process | what does a social media manager do | Informational / trust |
| /contact | social media consultation |  | Transactional |
| /faqs | social media management FAQs | what is social media management; is social media management worth it | Informational |
| /resources | social media resources for business | social media audit checklist; Australian key dates | Informational |
| /services/social-media-management | professional social media management | outsourced social media management; social media manager Australia; social media management company | Commercial |
| /services/social-media-marketing | social media marketing services Australia | social media marketing agency; social media campaigns; social media marketing for business | Commercial |
| /services/facebook-management | Facebook management services | Facebook page management; Facebook marketing Australia; Facebook manager for business | Commercial |
| /services/instagram-management | Instagram management services | Instagram account management; Instagram marketing Australia; Instagram content creation | Commercial |
| /services/linkedin-management | LinkedIn management services | LinkedIn marketing Australia; LinkedIn ghostwriting; LinkedIn company page management | Commercial |
| /services/tiktok-management | TikTok management services | TikTok marketing Australia; TikTok agency; TikTok content creation | Commercial |
| /services/pinterest-management | Pinterest management services | Pinterest marketing Australia; Pinterest for business; Pinterest SEO | Commercial |
| /services/youtube-management | YouTube management services | YouTube channel management; YouTube marketing Australia; video SEO | Commercial |
| /services/social-media-content-creation | social media content creation | social media content creator; content creation agency Australia; social media graphics | Commercial |
| /services/social-media-strategy | social media strategy | social media consultant Australia; social media consulting; social media plan for business | Commercial |
| /services/social-media-advertising | social media advertising | Facebook ads agency Australia; paid social; Instagram advertising | Commercial |
| /services/social-media-account-management | social media account management | social media account setup; Meta Business Manager setup; business social media security | Commercial |
| /services/community-management | community management | social media community manager; social media moderation; comment management | Commercial |
| /services/social-media-reporting-analytics | social media reporting | social media analytics; social media KPIs; social media report template | Commercial |
| /industries/small-business | social media management for small business | affordable social media management; small business social media Australia; social media help for small business | Commercial (vertical) |
| /industries/ecommerce | social media management for eCommerce | eCommerce social media agency; social media for online stores; Shopify social media marketing | Commercial (vertical) |
| /industries/restaurants | social media management for restaurants | restaurant social media marketing; café social media; hospitality social media agency | Commercial (vertical) |
| /industries/real-estate | real estate social media management | social media for real estate agents; real estate social media marketing Australia; property social media | Commercial (vertical) |
| /industries/healthcare-wellness | healthcare social media management | social media for medical practices; allied health social media; wellness social media marketing | Commercial (vertical) |
| /industries/beauty | beauty salon social media management | social media for hair salons; beauty brand social media; salon Instagram marketing | Commercial (vertical) |
| /industries/professional-services | social media for professional services | social media for accountants; law firm social media; financial adviser social media | Commercial (vertical) |
| /industries/retail | retail social media management | social media for retail stores; boutique social media marketing; retail marketing Australia | Commercial (vertical) |
| /industries/education | social media management for education | RTO social media marketing; social media for tutors; training provider marketing | Commercial (vertical) |
| /industries/home-services | social media for tradies | home services social media marketing; social media for cleaning businesses; tradie marketing Australia | Commercial (vertical) |
| /blog/social-media-management-services-australia-guide | social media management services Australia |  | Informational |
| /blog/how-much-does-social-media-management-cost-australia | social media management cost Australia |  | Informational |
| /blog/how-to-choose-a-social-media-management-agency | how to choose a social media agency |  | Informational |
| /blog/how-to-build-a-social-media-content-calendar | social media content calendar |  | Informational |
| /blog/how-often-should-businesses-post-on-social-media | how often should businesses post on social media |  | Informational |
| /blog/how-to-switch-social-media-agencies | how to switch social media agencies | changing social media agency; social media agency handover checklist | Informational |
| /blog/what-can-ndis-providers-post-on-social-media | what can NDIS providers post on social media | NDIS provider social media; NDIS social media consent | Informational |
| /blog/what-can-childcare-centres-post-on-social-media | what can childcare centres post on social media | childcare social media post ideas; social media for childcare centres; childcare photo consent | Informational |
| /blog/who-is-responsible-for-comments-on-your-facebook-page | who is responsible for comments on a business Facebook page | Facebook comment moderation Australia; can you delete negative comments on Facebook business page; social media comment policy | Informational |
| /blog/what-can-dentists-post-on-social-media | what can dentists post on social media | dental practice social media ideas; Ahpra rules for dentists on social media; can dentists share Google reviews | Informational |
| /blog/what-can-real-estate-agents-post-on-social-media | what can real estate agents post on social media | real estate agent social media post ideas; real estate social media rules Australia; coming soon property posts | Informational |
| /blog/do-tradies-need-licence-number-on-social-media | do tradies need a licence number on social media | licence number in advertising; tradie Facebook post ideas; posting photos of customer homes | Informational |
| /blog/what-can-beauty-salons-post-on-social-media | what can beauty salons post on social media | beauty salon post ideas; can salons advertise Botox on Instagram; salon client photo consent | Informational |

## Cannibalisation rules

- **Homepage** owns "social media management service(s)" + Australia. The service page `/services/social-media-management` targets the *outsourced / professional* angle, not the head term.
- **/services/social-media-marketing** owns "marketing" (campaigns), management pages own "management" (ongoing).
- **/pricing** owns "packages" and "cost" commercially; the cost blog post owns the informational "how much does it cost" query and links to /pricing.
- **/industries/small-business** owns "for small business" and "affordable".
- **/services/social-media-account-management** owns setup, access and security, not general management.
- City keywords (Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, Gold Coast, Newcastle, Hobart) are covered on /about ("Where we work") and FAQs. Do **not** create city pages until there is genuine local presence or content (see seo-strategy.md).
- **/blog/how-to-switch-social-media-agencies** owns leaving and handover queries. `/blog/how-to-choose-a-social-media-management-agency` owns selection, and `/services/social-media-account-management` owns account setup and access as a service.
- **/blog/what-can-ndis-providers-post-on-social-media** owns NDIS queries. `/industries/healthcare-wellness` owns clinics and allied health.
- **/blog/what-can-childcare-centres-post-on-social-media** owns childcare and early learning queries. `/industries/education` owns RTOs, tutors and training providers.
- **/blog/who-is-responsible-for-comments-on-your-facebook-page** owns the legal responsibility, comment policy and "can I delete comments" queries. `/services/community-management` owns moderation as a service.
- The four industry rule guides (dentists, real estate agents, tradies, beauty salons) own "what can [industry] post" and the advertising rules for that industry. The matching `/industries/` page owns "social media management for [industry]" and links to the guide.
- **/blog/do-tradies-need-licence-number-on-social-media** owns licence number queries. `/industries/home-services` owns "social media for tradies".
- "Australian Business Marketing" now has five posts, so its category page is indexable and in the sitemap.
- Check the category count before adding a post: a third post makes its category page indexable, and "Social Media Management" would then compete with the homepage.
