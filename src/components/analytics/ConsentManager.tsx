"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { CONSENT_KEY, analyticsIds, hasAnyTracker, trackEvent, type ConsentState } from "./consent";

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function readConsent(): string | null {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}
export function saveConsent(state: Omit<ConsentState, "decided">) {
  localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...state, decided: true }));
  listeners.forEach((l) => l());
}
export function resetConsent() {
  localStorage.removeItem(CONSENT_KEY);
  listeners.forEach((l) => l());
}

/**
 * Consent banner and tracker loader.
 * - Nothing optional loads until the visitor opts in.
 * - The banner only appears when at least one tracking ID is configured.
 * - Clicks on elements with `data-track="event_name"` fire conversion events.
 */
export function ConsentManager() {
  const raw = useSyncExternalStore(subscribe, readConsent, () => "ssr");
  const [showDetails, setShowDetails] = useState(false);
  const consent: ConsentState | null = raw && raw !== "ssr" ? JSON.parse(raw) : null;
  const undecided = raw === null;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (el?.dataset.track) trackEvent(el.dataset.track, { location: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const analytics = Boolean(consent?.analytics);
  const marketing = Boolean(consent?.marketing);

  return (
    <>
      {analytics && analyticsIds.gtm && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${analyticsIds.gtm}');`}
        </Script>
      )}
      {analytics && analyticsIds.ga4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsIds.ga4}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${analyticsIds.ga4}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {marketing && analyticsIds.metaPixel && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${analyticsIds.metaPixel}');fbq('track','PageView');`}
        </Script>
      )}

      {hasAnyTracker && undecided && (
        <div role="dialog" aria-live="polite" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-[60] sm:right-auto sm:left-5 sm:bottom-5 sm:max-w-md">
          <div className="rounded-[var(--radius-lg)] border border-line bg-white p-5 shadow-[0_24px_60px_-20px_rgba(20,24,43,0.45)]">
            <p className="font-display text-lg font-bold text-night">Your privacy choices</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              We use optional analytics and advertising cookies to understand how the site is used and to measure enquiries. They only load if you agree.{" "}
              <Link href="/privacy-policy" className="text-brand underline underline-offset-2">
                Privacy Policy
              </Link>
            </p>
            {showDetails && (
              <ConsentDetails
                onSave={(a, m) => saveConsent({ analytics: a, marketing: m })}
              />
            )}
            {!showDetails && (
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => saveConsent({ analytics: true, marketing: true })} className="min-h-11 rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-strong">
                  Accept all
                </button>
                <button type="button" onClick={() => saveConsent({ analytics: false, marketing: false })} className="min-h-11 rounded-full px-5 text-sm font-semibold text-night ring-1 ring-line hover:ring-night">
                  Reject optional
                </button>
                <button type="button" onClick={() => setShowDetails(true)} className="min-h-11 px-3 text-sm font-semibold text-brand underline underline-offset-2">
                  Choose
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function ConsentDetails({ onSave }: { onSave: (analytics: boolean, marketing: boolean) => void }) {
  const [a, setA] = useState(false);
  const [m, setM] = useState(false);
  return (
    <div className="mt-4 space-y-3">
      <label className="flex items-start gap-3 text-sm text-night">
        <input type="checkbox" checked={a} onChange={(e) => setA(e.target.checked)} className="mt-0.5 size-4 accent-[var(--brand-primary)]" />
        <span>
          <strong className="font-semibold">Analytics</strong>: Google Analytics or Tag Manager, to see which pages help visitors.
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm text-night">
        <input type="checkbox" checked={m} onChange={(e) => setM(e.target.checked)} className="mt-0.5 size-4 accent-[var(--brand-primary)]" />
        <span>
          <strong className="font-semibold">Advertising</strong>: Meta Pixel, to measure ad performance.
        </span>
      </label>
      <button type="button" onClick={() => onSave(a, m)} className="min-h-11 rounded-full bg-brand px-5 text-sm font-semibold text-white">
        Save choices
      </button>
    </div>
  );
}
