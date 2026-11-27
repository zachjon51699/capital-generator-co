import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms for using the Capital Generator Co. website.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <SiteShell>
      <Section>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms of Use", path: "/terms/" },
          ]}
        />
        <h1 className="mt-8 font-display text-4xl text-navy">Terms of Use</h1>
        <p className="mt-3 text-sm text-muted">Last updated November 27, 2026</p>
      </Section>
      <CtaBand leadType="terms" />
      <Section>
        <div className="prose-cgc max-w-3xl">
          <p>
            By using {site.domain} you agree to these terms. The site provides educational
            information about residential standby generators and a way to request a consultation
            with {site.name}.
          </p>
          <h2>Form submissions</h2>
          <p>
            Submitting a form does not create a contract, require a deposit, or by itself schedule
            installation. It requests a follow-up about residential standby generator options for
            your home.
          </p>
          <h2>No professional advice</h2>
          <p>
            Articles about sizing, cost, fuel, and electrical equipment are educational. They are
            not engineering, legal, or code-compliance advice. Installation must follow applicable
            law and be performed by appropriately licensed parties when work is offered.
          </p>
          <h2>Accuracy</h2>
          <p>
            We work to keep information accurate and to avoid unverified claims. Manufacturer pages
            describe a planned Generac, Briggs & Stratton, and Kohler lineup and do not imply current
            authorization. Permitting notes tell you to confirm with the local building department.
          </p>
          <h2>Liability</h2>
          <p>
            The site is provided as-is. We are not liable for decisions made solely from general
            educational content, including purchases from other companies.
          </p>
        </div>
      </Section>
    </SiteShell>
  );
}
