import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { Eyebrow, Section } from "@/components/ui/Section";
import { generalFaqs } from "@/content/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Generator FAQs | Capital Generator Co.",
  description:
    "Answers about standby generators, sizing, cost, service areas, and working with Capital Generator Co. in South Louisiana.",
  path: "/resources/faq/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Resources", path: "/resources/buying-guide/" },
  { name: "FAQs", path: "/resources/faq/" },
];

export default function FaqPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Generator FAQs",
            description: metadata.description || "",
            path: "/resources/faq/",
          }),
          breadcrumbJsonLd(crumbs),
          faqJsonLd(generalFaqs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <Eyebrow className="mt-8">Resources</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">
          Frequently asked questions
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Direct answers. If a claim would require a license, a completed job, or a phone number we
          do not have, it is not on this list.
        </p>
      </Section>
      <CtaBand leadType="faq" />
      <Section>
        <div className="max-w-3xl">
          <FaqList items={generalFaqs} />
        </div>
      </Section>
    </SiteShell>
  );
}
