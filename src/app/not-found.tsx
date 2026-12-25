import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { SiteShell } from "@/components/layout/SiteShell";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell>
    <section className="relative overflow-hidden bg-cloud">
      <div className="wave-line-blue absolute inset-x-0 bottom-12 h-4" aria-hidden="true" />
      <div className="container-site relative flex min-h-[70vh] flex-col items-start justify-center py-20">
        <LogoMark className="size-16" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-3 text-[2.4rem] leading-tight font-medium text-night sm:text-[3.4rem]">This page has drifted out to sea.</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">The page you are looking for may have moved or no longer exists. Try one of these instead:</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Our services
          </ButtonLink>
        </div>
        <p className="mt-8 text-sm text-muted">
          Need help? <Link href="/contact" className="text-brand underline underline-offset-2">Contact us</Link>.
        </p>
      </div>
    </section>
    </SiteShell>
  );
}
