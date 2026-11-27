import Link from "next/link";
import type { Route } from "next";
import { Logo } from "@/components/brand/Logo";
import { footerNav } from "@/config/navigation";
import { hasEmail, hasPhone, isPrelaunch, site } from "@/config/site";
import { publishedLocations } from "@/content/locations";
import { TrackedEmail, TrackedTel } from "@/components/analytics/TrackedLink";

export function Footer() {
  return (
    <footer className="bg-navy-800 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            Residential standby generator education and planned installation for South
            Louisiana homes. {site.slogan}.
          </p>
          {isPrelaunch() ? (
            <p className="mt-4 text-xs leading-5 text-white/55">
              Planned services are not currently available. Anticipated launch:{" "}
              {site.anticipatedLaunch}.
            </p>
          ) : null}
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-white uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {footerNav.explore.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white" href={item.href as Route}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-white uppercase">
            Planned service areas
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {publishedLocations().map((location) => (
              <li key={location.slug}>
                <Link
                  className="hover:text-white"
                  href={`/service-areas/${location.slug}/` as Route}
                >
                  {location.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-white uppercase">
            Company
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {footerNav.resources.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white" href={item.href as Route}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-1 text-sm text-white/75">
            {hasPhone() ? (
              <p>
                <TrackedTel href={site.contact.phoneHref}>{site.contact.phone}</TrackedTel>
              </p>
            ) : (
              <p>Phone number will be published when operations begin.</p>
            )}
            {hasEmail() ? (
              <p>
                <TrackedEmail href={`mailto:${site.contact.email}`}>{site.contact.email}</TrackedEmail>
              </p>
            ) : (
              <p>Use the interest form for now — email is not published yet.</p>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © 2026 {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-4">
            {footerNav.legal.map((item) => (
              <Link key={item.href} className="hover:text-white" href={item.href as Route}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
