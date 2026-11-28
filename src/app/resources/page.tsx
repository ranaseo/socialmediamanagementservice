import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CalendarRange, ClipboardCheck, Compass, Gauge, ListChecks } from "lucide-react";
import { posts } from "@/data/posts";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const title = "Free Social Media Resources & Checklists";
const description =
  "Free social media resources for Australian businesses: a profile audit checklist, content pillar planner, platform picker, Australian key dates and guides.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/resources" });

const checklist = [
  "Profile photo is your logo or a clear photo of you, sized correctly for each platform",
  "Business name is consistent with your website and Google Business Profile",
  "Bio explains what you do, who you help and where, in one or two lines",
  "Contact buttons, booking links and website link work and are up to date",
  "Business hours and service areas are correct",
  "Highlights or featured sections show your services, reviews shared with permission and FAQs",
  "Your last post is less than two weeks old",
  "Two-factor authentication is on, and only current team members have admin access",
];

const keyDates = [
  ["January", "New Year, Australia Day long weekend, back to school"],
  ["February", "Valentine’s Day, school term starts"],
  ["March–April", "Easter, ANZAC Day, autumn school holidays"],
  ["May", "Mother’s Day, EOFY planning begins"],
  ["June", "End of Financial Year sales and tax-time content"],
  ["July", "New financial year, winter school holidays"],
  ["September", "Father’s Day, spring school holidays"],
  ["November", "Click Frenzy, Black Friday, Cyber Monday"],
  ["December", "Christmas trading, Boxing Day, summer holidays"],
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Free social media resources for Australian businesses"
        intro="Practical tools you can use today, whether you manage social media yourself or work with an agency."
        crumbs={[{ name: "Resources", path: "/resources" }]}
        cta={false}
      />

      <nav aria-label="On this page" className="border-b border-line">
        <ul className="container-site flex gap-2 overflow-x-auto py-4 text-sm">
          {[
            ["#audit-checklist", "Profile audit checklist"],
            ["#content-pillars", "Content pillar planner"],
            ["#platform-picker", "Platform picker"],
            ["#key-dates", "Australian key dates"],
            ["#guides", "Guides"],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} className="inline-flex min-h-10 items-center rounded-full bg-cloud px-4 whitespace-nowrap text-night hover:bg-cloud-deep">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="audit-checklist" className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <ClipboardCheck className="size-8 text-brand" aria-hidden="true" />
            <h2 className="mt-4 text-[2rem] leading-tight font-extrabold text-night">Social media profile audit checklist</h2>
            <p className="mt-4 text-muted">Run through this list for each platform. Anything you cannot tick is a quick win.</p>
          </div>
          <ul className="space-y-3">
            {checklist.map((c) => (
              <li key={c} className="flex gap-3 rounded-xl border border-line p-4 text-[0.98rem] text-night">
                <ListChecks className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="content-pillars" className="bg-cloud py-16 sm:py-20">
        <div className="container-site">
          <Compass className="size-8 text-brand" aria-hidden="true" />
          <h2 className="mt-4 text-[2rem] font-extrabold text-night">Content pillar planner</h2>
          <p className="mt-4 max-w-2xl text-muted">Most businesses can plan a month of content around four pillars. Aim for a balance, with promotion making up no more than about a quarter of posts.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Educate", "Tips, how-tos and answers to the questions customers ask before buying."],
              ["Prove", "Results, process, behind-the-scenes and customer stories shared with permission."],
              ["Connect", "Your team, values, community involvement and personality."],
              ["Promote", "Offers, launches, events and clear calls to action."],
            ].map(([h, t]) => (
              <div key={h} className="rounded-[var(--radius-md)] border border-cloud-deep bg-white p-6">
                <h3 className="text-lg font-bold text-night">{h}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="platform-picker" className="py-16 sm:py-20">
        <div className="container-site">
          <Gauge className="size-8 text-brand" aria-hidden="true" />
          <h2 className="mt-4 text-[2rem] font-extrabold text-night">Platform picker</h2>
          <div className="mt-8 overflow-x-auto rounded-[var(--radius-md)] border border-line">
            <table className="w-full min-w-[640px] text-left text-[0.95rem]">
              <caption className="sr-only">Which social media platform suits which business goal</caption>
              <thead className="bg-cloud text-night">
                <tr>
                  <th scope="col" className="p-4 font-semibold">If your main goal is…</th>
                  <th scope="col" className="p-4 font-semibold">Start with</th>
                  <th scope="col" className="p-4 font-semibold">Consider adding</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-muted">
                {[
                  ["Local enquiries and bookings", "Facebook, Instagram", "Google Business Profile"],
                  ["Online product sales", "Instagram, Facebook", "TikTok, Pinterest"],
                  ["B2B leads and referrals", "LinkedIn", "YouTube"],
                  ["Reaching younger audiences", "TikTok, Instagram", "YouTube Shorts"],
                  ["Long-term website traffic", "Pinterest, YouTube", "Blog content"],
                  ["Recruiting staff", "LinkedIn, Facebook", "Instagram"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="p-4 font-medium text-night">
                      {row[0]}
                    </th>
                    <td className="p-4">{row[1]}</td>
                    <td className="p-4">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="key-dates" className="bg-cloud py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <CalendarRange className="size-8 text-brand" aria-hidden="true" />
            <h2 className="mt-4 text-[2rem] leading-tight font-extrabold text-night">Australian key dates for social media</h2>
            <p className="mt-4 text-muted">Plan campaigns four to six weeks before each date. Check exact dates each year, as some move, and add state public holidays for your area.</p>
          </div>
          <dl className="divide-y divide-cloud-deep rounded-[var(--radius-md)] border border-cloud-deep bg-white">
            {keyDates.map(([m, d]) => (
              <div key={m} className="grid grid-cols-[120px_1fr] gap-4 p-4">
                <dt className="font-semibold text-night">{m}</dt>
                <dd className="text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="guides" className="py-16 sm:py-20">
        <div className="container-site">
          <BookOpen className="size-8 text-brand" aria-hidden="true" />
          <h2 className="mt-4 text-[2rem] font-extrabold text-night">Guides</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block rounded-xl border border-line p-5 font-semibold text-night hover:border-brand/50 hover:text-brand">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Want us to run the checklist for you?" text="We will audit your social media profiles for free and share practical recommendations." cta="Get a Free Audit" />
      <JsonLd data={webPageSchema({ path: "/resources", name: title, description })} />
    </>
  );
}
