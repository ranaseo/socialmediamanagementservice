"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { budgetOptions, serviceOptions, validateContact, type FieldErrors } from "@/lib/contact-schema";
import { trackEvent } from "@/components/analytics/consent";
import { cn } from "@/lib/utils";

type Status = { state: "idle" | "submitting" | "success" | "error"; message?: string };

const inputClass =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-[1rem] text-night placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 aria-[invalid=true]:border-red-700";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.94rem] font-semibold text-night">
        {label} {optional ? <span className="font-normal text-muted">(optional)</span> : <span className="text-brand" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
          <AlertCircle className="size-4" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const noopSubscribe = () => () => {};
function readPackageParam() {
  const pkg = new URLSearchParams(window.location.search).get("package") ?? "";
  return /^[a-z-]{3,20}$/.test(pkg) ? pkg : "";
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const packageInterest = useSyncExternalStore(noopSubscribe, readPackageParam, () => "");
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: String(fd.get("fullName") ?? ""),
      businessName: String(fd.get("businessName") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      website: String(fd.get("website") ?? ""),
      services: fd.getAll("services").map(String),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
      packageInterest,
      company_url: String(fd.get("company_url") ?? ""),
      elapsedMs: Date.now() - startedAt.current,
    };

    const check = validateContact(payload);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus({ state: "error", message: "Please check the highlighted fields." });
      const first = Object.keys(check.errors)[0];
      document.getElementById(first === "services" ? "services-group" : first)?.focus();
      return;
    }
    setErrors({});
    setStatus({ state: "submitting" });

    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors };
      if (res.ok && json.ok) {
        setStatus({ state: "success", message: json.message });
        trackEvent("contact_form_submit", { package: packageInterest || "none" });
        (e.target as HTMLFormElement).reset();
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus({ state: "error", message: json.message || "Sorry, something went wrong. Please try again." });
      }
    } catch {
      setStatus({ state: "error", message: "We couldn’t reach the server. Please check your connection and try again." });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status.state === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[var(--radius-lg)] border border-brand/30 bg-brand-soft p-8 text-night">
        <CheckCircle2 className="size-10 text-brand" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold">Enquiry sent</h2>
        <p className="mt-2 text-[1.02rem] leading-relaxed">{status.message}</p>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Free consultation request">
      {packageInterest && (
        <p className="rounded-xl bg-cloud px-4 py-3 text-sm text-night">
          Enquiring about: <strong className="capitalize">{packageInterest === "custom" ? "a custom quote" : `${packageInterest} package`}</strong>
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="fullName" label="Full name" error={errors.fullName}>
          <input id="fullName" name="fullName" type="text" autoComplete="name" required className={inputClass} {...err("fullName")} />
        </Field>
        <Field id="businessName" label="Business name" optional error={errors.businessName}>
          <input id="businessName" name="businessName" type="text" autoComplete="organization" className={inputClass} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} {...err("email")} />
        </Field>
        <Field id="phone" label="Phone" optional error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className={inputClass} {...err("phone")} />
        </Field>
        <Field id="website" label="Website" optional error={errors.website}>
          <input id="website" name="website" type="text" inputMode="url" autoComplete="url" placeholder="yourbusiness.com.au" className={inputClass} {...err("website")} />
        </Field>
        <Field id="budget" label="Monthly marketing budget" optional>
          <select id="budget" name="budget" defaultValue="" className={inputClass}>
            <option value="">Select a range</option>
            {budgetOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset id="services-group" tabIndex={-1} aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="text-[0.94rem] font-semibold text-night">
          Required services <span className="text-brand" aria-hidden="true">*</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((s) => (
            <label key={s} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line px-4 py-3 text-[0.94rem] text-night transition-colors hover:border-brand/50 has-[:checked]:border-brand has-[:checked]:bg-brand-soft">
              <input type="checkbox" name="services" value={s} className="mt-0.5 size-4 shrink-0 accent-[var(--brand-primary)]" />
              {s}
            </label>
          ))}
        </div>
        {errors.services && (
          <p id="services-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
            <AlertCircle className="size-4" aria-hidden="true" />
            {errors.services}
          </p>
        )}
      </fieldset>

      <Field id="message" label="Message" error={errors.message}>
        <textarea id="message" name="message" rows={5} required placeholder="Tell us about your business, your goals and what you need help with." className={inputClass} {...err("message")} />
      </Field>

      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status.state === "error" && (
          <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {status.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          We use your details only to respond to your enquiry. See our{" "}
          <a href="/privacy-policy" className="text-brand underline underline-offset-2">
            Privacy Policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={status.state === "submitting"}
          className={cn(
            "inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-70",
          )}
        >
          {status.state === "submitting" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {status.state === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
