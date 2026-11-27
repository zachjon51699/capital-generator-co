import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow, Section } from "@/components/ui/Section";
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Home Standby Generator Buying Guide | Capital Generator Co.",
  description:
    "A practical buying guide for Louisiana homeowners considering a whole-home standby generator: loads, fuel, placement, cost factors, and what to ignore.",
  path: "/resources/buying-guide/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Resources", path: "/resources/buying-guide/" },
  { name: "Buying guide", path: "/resources/buying-guide/" },
];

export default function BuyingGuidePage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Home Standby Generator Buying Guide",
            description: metadata.description || "",
            path: "/resources/buying-guide/",
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <Eyebrow className="mt-8">Resources</Eyebrow>
        <h1 className="mt-3 max-w-4xl font-display text-4xl text-navy sm:text-5xl">
          Generator buying guide for South Louisiana homes
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Use this as a sequence, not a catalog. Capital Generator Co. plans to represent Generac,
          Briggs & Stratton, and Kohler. Those pages are educational. We are not an authorized
          dealer today. Request a free consultation when you are ready to talk about your home.
        </p>
      </Section>
      <Section tone="paper">
        <ol className="grid gap-6 md:grid-cols-2">
          {[
            {
              n: "01",
              t: "Write the must-run list",
              b: "Air conditioning, refrigeration, medical devices, pumps, and communications. If it is not on the list, it can wait.",
            },
            {
              n: "02",
              t: "Name the fuel you actually have",
              b: "Natural gas meter, propane tank, or neither. Do not shop kilowatts before you shop fuel.",
            },
            {
              n: "03",
              t: "Photograph the panel and the yard",
              b: "Service size, crowding, and the strip of ground that could legally hold a pad matter more than a brochure rendering.",
            },
            {
              n: "04",
              t: "Separate equipment price from installed price",
              b: "Transfer equipment, piping, concrete, and permits are not extras. They are the installation.",
            },
            {
              n: "05",
              t: "Ignore square-footage charts",
              b: "Two 2,200-square-foot houses in the same parish can need different machines because HVAC and fuel differ.",
            },
            {
              n: "06",
              t: "Plan maintenance before the first outage",
              b: "Exercise cycles are not oil changes. A unit that sits unserviced is a decorative box.",
            },
          ].map((item) => (
            <li key={item.n} className="bg-white p-6">
              <p className="font-sans text-xs font-semibold tracking-[0.18em] text-orange">{item.n}</p>
              <h2 className="mt-2 font-sans text-xl font-bold text-navy">{item.t}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{item.b}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/generators/sizing/" variant="secondary">
            Sizing
          </ButtonLink>
          <ButtonLink href="/generators/installation-cost/" variant="secondary">
            Cost factors
          </ButtonLink>
          <ButtonLink href="/resources/blog/" variant="secondary">
            Articles
          </ButtonLink>
        </div>
      </Section>
      <CtaBand title="Bring your list. We will file it for launch." leadType="buying-guide" />
    </SiteShell>
  );
}
