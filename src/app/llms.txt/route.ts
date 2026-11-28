import { siteConfig, absoluteUrl } from "@/config/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";
import { generalFaqs } from "@/data/faqs";

/** Optional machine-readable site guide (llmstxt.org format). Not a ranking factor. */
async function buildLlmsTxt() {
  "use cache";
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `- Business type: Social media management agency (ProfessionalService)`,
    `- Service area: ${siteConfig.areaServed.join(", ")} (${siteConfig.serviceModel.toLowerCase()})`,
    `- Website: ${siteConfig.url}`,
    `- Contact: ${absoluteUrl("/contact")}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`),
    "",
    "## Industries",
    ...industries.map((i) => `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.summary}`),
    "",
    "## Key pages",
    `- [Pricing & packages](${absoluteUrl("/pricing")}): Starter, Growth and Premium packages, tailored after a free consultation`,
    `- [Our process](${absoluteUrl("/process")}): Six-step process from discovery to monthly reporting`,
    `- [About us](${absoluteUrl("/about")})`,
    `- [FAQs](${absoluteUrl("/faqs")})`,
    `- [Resources](${absoluteUrl("/resources")})`,
    "",
    "## Guides",
    ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "## Quick answers",
    ...generalFaqs.slice(0, 6).flatMap((f) => [`### ${f.question}`, f.answer, ""]),
  ];
  return lines.join("\n");
}

export async function GET() {
  return new Response(await buildLlmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
