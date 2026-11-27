import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/ui/FaqList";
import { Eyebrow } from "@/components/ui/Section";
import { landingFaqs } from "@/content/faqs";
import { isPrelaunch, prelaunchDisclosure, site } from "@/config/site";
import { buildMetadata, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Register Your Interest | Capital Generator Co.",
  description:
    "Join the Capital Generator Co. interest list for planned residential standby generator installation in South Louisiana. No contract, deposit, or scheduled install.",
  path: "/free-consultation/",
});

export default function FreeConsultationPage() {
  return (
    <SiteShell minimal>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Register Your Interest",
            description: metadata.description || "",
            path: "/free-consultation/",
          }),
          faqJsonLd(landingFaqs),
        ]}
      />
      <main className="bg-paper">
        <div className="relative isolate overflow-hidden bg-navy">
          <Image
            src="/images/louisiana-storm-sky.jpg"
            alt="Storm clouds over a South Louisiana residential street"
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
            <Eyebrow>South Louisiana · Planned launch {site.anticipatedLaunch}</Eyebrow>
            <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl">
              {isPrelaunch()
                ? "Register your interest before the next outage season."
                : "Request a free consultation."}
            </h1>
            <p className="mt-4 text-lg leading-8 text-white/85">
              Whole-home standby generators for homeowners across Greater Baton Rouge and planned
              South Louisiana markets. This page collects expressions of interest — not a booked
              installation.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl text-navy">Why homeowners are getting on the list</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-muted">
              <li>
                <strong className="text-navy">Automatic backup, not cords.</strong> Standby systems
                are designed to start and transfer without you standing outside.
              </li>
              <li>
                <strong className="text-navy">Cooling is part of the design conversation.</strong>{" "}
                Louisiana air conditioning is treated as a load, not a footnote.
              </li>
              <li>
                <strong className="text-navy">Geography that matches the house.</strong> Planned
                coverage includes Baton Rouge, the Northshore, New Orleans, Lafayette, Houma, and
                Thibodaux.
              </li>
              <li>
                <strong className="text-navy">No deposit to register.</strong> Joining the list does
                not create a contract.
              </li>
            </ul>
            <p className="mt-6 text-xs leading-5 text-muted">{prelaunchDisclosure}</p>
            <p className="mt-4 text-sm">
              <a href="/privacy/" className="font-semibold text-navy underline">
                Privacy Policy
              </a>
            </p>
          </div>
          <LeadForm leadType="ads-landing" id="landing-form" compact />
        </div>

        <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
          <h2 className="font-display text-3xl text-navy">Questions</h2>
          <div className="mt-6">
            <FaqList items={landingFaqs} />
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
