export const CONSENT_KEY = "smms-consent-v1";
export type ConsentState = { analytics: boolean; marketing: boolean; decided: true };

export const analyticsIds = {
  ga4: process.env.NEXT_PUBLIC_GA4_ID || "",
  gtm: process.env.NEXT_PUBLIC_GTM_ID || "",
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
};

export const hasAnyTracker = Boolean(analyticsIds.ga4 || analyticsIds.gtm || analyticsIds.metaPixel);

type Win = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

/**
 * Fire a conversion event. Does nothing unless the matching tracker has been
 * loaded, which only happens after consent.
 */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as Win;
  w.dataLayer?.push({ event: name, ...params });
  w.gtag?.("event", name, params);
  if (w.fbq) {
    if (name === "contact_form_submit") w.fbq("track", "Lead", params);
    else if (name === "consultation_click" || name === "pricing_enquiry") w.fbq("trackCustom", name, params);
    else if (name === "phone_click" || name === "whatsapp_click" || name === "email_click") w.fbq("track", "Contact", params);
  }
}
