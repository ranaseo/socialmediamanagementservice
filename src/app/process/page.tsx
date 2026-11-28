import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/HomeSections";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const title = "Our Social Media Management Process";
const description =
  "How our social media management process works: discovery, audience research, strategy, content creation, publishing and monthly reporting and optimisation.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/process" });

const onboarding = [
  { week: "Week 1", text: "Consultation, goals, access setup and account audit." },
  { week: "Week 2", text: "Audience research, strategy and first content plan for approval." },
  { week: "Week 3", text: "First month of content produced and reviewed by you." },
  { week: "Week 4", text: "Publishing begins; monitoring and community management start." },
];

const faqs = [
  { question: "How involved do I need to be?", answer: "Expect a one-hour kickoff, then about 30 minutes a month to approve the plan and content. Sharing photos and videos from your business helps a lot." },
  { question: "How do approvals work?", answer: "We share the monthly plan and finished content in a shared folder or approval tool. You can approve, comment or request changes before anything is scheduled." },
  { question: "What tools do you use?", answer: "We typically use Meta Business Suite, native platform schedulers, Canva or Adobe for design and Google Analytics 4 for reporting. We adapt to tools you already use where practical." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="A clear, repeatable process for social media that works"
        answer="Our social media management process has six stages: discovery, audience research, strategy, content creation, publishing and management, then reporting and optimisation. The last four repeat every month, so your social media keeps improving."
        crumbs={[{ name: "Process", path: "/process" }]}
      />
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <ProcessSteps detailed />
        </div>
      </section>
      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Getting started" title="Your first month with us" intro="Typical onboarding takes around four weeks from consultation to your first published content." />
          <ol className="relative space-y-4 border-l-2 border-brand/20 pl-8">
            {onboarding.map((o) => (
              <li key={o.week} className="relative rounded-[var(--radius-md)] border border-cloud-deep bg-white p-5">
                <span className="absolute top-6 -left-[41px] size-4 rounded-full border-4 border-cloud bg-brand" aria-hidden="true" />
                <h3 className="font-display font-bold text-brand">{o.week}</h3>
                <p className="mt-1 text-night">{o.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[2rem] leading-tight font-extrabold text-night sm:text-[2.4rem]">Process FAQs</h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
      <CtaBand />
      <JsonLd data={webPageSchema({ path: "/process", name: title, description })} />
    </>
  );
}
