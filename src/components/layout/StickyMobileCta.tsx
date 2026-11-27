"use client";

import { buttonClass } from "@/components/ui/Button";
import { TrackedConsultation, TrackedTel } from "@/components/analytics/TrackedLink";
import { canShowClickToCall, ctas, site } from "@/config/site";

export function StickyMobileCta() {
  const cta = ctas();
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(16,38,61,0.12)] md:hidden">
      <div className="flex gap-2">
        <TrackedConsultation
          href={cta.mobile.href}
          location="sticky-mobile"
          className={buttonClass("primary", "flex-1")}
        >
          {cta.mobile.label}
        </TrackedConsultation>
        {canShowClickToCall() ? (
          <TrackedTel href={site.contact.phoneHref} className={buttonClass("navy", "flex-1")}>
            Call
          </TrackedTel>
        ) : null}
      </div>
    </div>
  );
}
