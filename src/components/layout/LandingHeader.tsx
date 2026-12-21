import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { TrackedTel } from "@/components/analytics/TrackedLink";
import { canShowClickToCall, site } from "@/config/site";

export function LandingHeader() {
  return (
    <header className="bg-navy">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>
        <div className="flex items-center gap-4">
          {canShowClickToCall() ? (
            <TrackedTel
              href={site.contact.phoneHref}
              className="whitespace-nowrap font-sans text-sm font-semibold text-white hover:text-orange"
            >
              {site.contact.phone}
            </TrackedTel>
          ) : null}
          <Link href="/privacy/" className="font-sans text-sm text-white/80 hover:text-white">
            Privacy
          </Link>
        </div>
      </div>
    </header>
  );
}
