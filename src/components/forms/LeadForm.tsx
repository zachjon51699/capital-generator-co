"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ctas, prelaunchDisclosure, site } from "@/config/site";
import { readAttribution, trackLeadSubmit } from "@/lib/analytics";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const timelines = [
  "As soon as possible",
  "Within 30 days",
  "Within 1–3 months",
  "Within 3–6 months",
  "Just researching",
] as const;

type Props = {
  leadType?: string;
  compact?: boolean;
  id?: string;
  className?: string;
};

export function LeadForm({
  leadType = "interest",
  compact = false,
  id = "interest-form",
  className,
}: Props) {
  const copy = ctas();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
    readAttribution();
  }, []);

  const fieldClass =
    "w-full border border-line bg-white px-3 py-2.5 font-sans text-sm text-navy placeholder:text-muted/70";

  const successMessage = useMemo(() => copy.success, [copy.success]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("submitting");

    const form = event.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") ?? "").trim();
    const lastName = String(data.get("lastName") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const zip = String(data.get("zip") ?? "").trim();

    if (!firstName || !lastName || !phone || !email || !zip) {
      setStatus("error");
      setError("First name, last name, phone, email, and ZIP code are required.");
      return;
    }

      const attribution = readAttribution();
      const page = window.location.pathname;

      const payload = {
        firstName,
        lastName,
        phone,
        email,
        zip,
        squareFootage: String(data.get("squareFootage") ?? ""),
        fuel: String(data.get("fuel") ?? ""),
        timeline: String(data.get("timeline") ?? ""),
        comments: String(data.get("comments") ?? ""),
        consent: data.get("consent") === "on",
        companyWebsite: String(data.get("companyWebsite") ?? ""),
        startedAt: startedAt.current,
        page,
        leadType,
        ...attribution,
      };

    try {
      const response = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !json.ok) {
        setStatus("error");
        setError(json.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      trackLeadSubmit(leadType, page);
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn("border border-line bg-white p-6", className)}
        role="status"
        aria-live="polite"
      >
        <h3 className="font-display text-2xl text-navy">Request received</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{successMessage}</p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className={cn("border border-line bg-white p-6 sm:p-8", className)}
    >
      <h2 className="font-display text-2xl text-navy sm:text-3xl">{copy.formTitle}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Share a few details about your home so we can follow up with a free generator quote.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-navy">
          First name{" "}
          <span className="font-normal text-muted">(required)</span>
          <input
            className={cn(fieldClass, "mt-1")}
            name="firstName"
            autoComplete="given-name"
            required
            aria-required="true"
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Last name{" "}
          <span className="font-normal text-muted">(required)</span>
          <input
            className={cn(fieldClass, "mt-1")}
            name="lastName"
            autoComplete="family-name"
            required
            aria-required="true"
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Phone{" "}
          <span className="font-normal text-muted">(required)</span>
          <input
            className={cn(fieldClass, "mt-1")}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-required="true"
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Email{" "}
          <span className="font-normal text-muted">(required)</span>
          <input
            className={cn(fieldClass, "mt-1")}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          ZIP code{" "}
          <span className="font-normal text-muted">(required)</span>
          <input
            className={cn(fieldClass, "mt-1")}
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            required
            aria-required="true"
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Home square footage <span className="font-normal text-muted">(optional)</span>
          <input className={cn(fieldClass, "mt-1")} name="squareFootage" inputMode="numeric" />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Fuel available <span className="font-normal text-muted">(optional)</span>
          <select className={cn(fieldClass, "mt-1")} name="fuel" defaultValue="">
            <option value="">Select one</option>
            <option value="natural-gas">Natural gas</option>
            <option value="propane">Propane</option>
            <option value="unsure">Not sure</option>
            <option value="neither">Neither yet</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-navy">
          Timeline <span className="font-normal text-muted">(optional)</span>
          <select className={cn(fieldClass, "mt-1")} name="timeline" defaultValue="">
            <option value="">Select one</option>
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-navy sm:col-span-2">
          Notes about your home <span className="font-normal text-muted">(optional)</span>
          <textarea
            className={cn(fieldClass, compact ? "mt-1 min-h-16" : "mt-1 min-h-24")}
            name="comments"
            rows={compact ? 2 : 4}
            placeholder="City, natural gas or propane, air-conditioning notes…"
          />
        </label>
      </div>

      <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-muted">
        <input
          type="checkbox"
          name="consent"
          className="mt-1 h-4 w-4 shrink-0 border-line accent-orange"
          required
        />
        <span>
          I agree to be contacted by {site.name} by phone, email, or text about this
          request. Message and data rates may apply. This is not a contract. See our{" "}
          <Link href="/privacy/" className="font-semibold text-navy underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {error ? (
        <p className="mt-4 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <button className={cn(buttonClass("primary"), "mt-6 w-full sm:w-auto")} type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting…" : copy.formSubmit}
      </button>

      <p className="mt-4 text-xs leading-5 text-muted">{prelaunchDisclosure}</p>
    </form>
  );
}
