import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { landingFaqs } from "@/content/faqs";
import { prelaunchDisclosure } from "@/config/site";
import { buildMetadata, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Free Generator Quote | Capitol Generators",
  description:
    "Get a free generator quote for whole-home generator installation in Baton Rouge and Greater Baton Rouge. Tell us about your home and we will follow up.",
  path: "/free-consultation/",
});

export default function FreeConsultationPage() {
  return (
    <SiteShell minimal>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Free Consultation",
            description: metadata.description || "",
            path: "/free-consultation/",
          }),
          faqJsonLd(landingFaqs),
        ]}
      />
      <main className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h1 className="font-display text-4xl text-navy sm:text-5xl">
            Get a free quote for whole-home generator installation
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
            Tell us about your Baton Rouge-area home — fuel, square footage if you know it, and
            what you want running during an outage. We will follow up. Submitting this form does
            not book an installation or require a deposit.
          </p>
        </div>
        <CtaBand leadType="free-consultation" />
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-3xl text-navy">Why homeowners request a consultation</h2>
          <ul className="mt-6 max-w-3xl space-y-4 text-sm leading-6 text-muted">
            <li>
              <strong className="text-navy">Automatic backup, not cords.</strong> Standby systems
              are designed to start and transfer without you standing outside.
            </li>
            <li>
              <strong className="text-navy">Cooling is part of the design conversation.</strong>{" "}
              Louisiana air conditioning is treated as a load, not a footnote.
            </li>
            <li>
              <strong className="text-navy">Geography that matches the house.</strong> Coverage
              includes Baton Rouge, the Northshore, New Orleans, Lafayette, Houma, and Thibodaux.
            </li>
            <li>
              <strong className="text-navy">No deposit to get started.</strong> A consultation
              request does not create a contract.
            </li>
          </ul>
          <p className="mt-6 text-xs leading-5 text-muted">{prelaunchDisclosure}</p>
          <p className="mt-4 text-sm">
            <a href="/privacy/" className="font-semibold text-navy underline">
              Privacy Policy
            </a>
          </p>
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
