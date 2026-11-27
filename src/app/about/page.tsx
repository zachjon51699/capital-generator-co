import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow, Section } from "@/components/ui/Section";
import { brands, plannedManufacturerLineup } from "@/content/brands";
import { installationSteps } from "@/content/process";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Capital Generator Co.",
  description:
    "Capital Generator Co. serves South Louisiana homeowners considering residential standby generators, with Greater Baton Rouge as the primary market.",
  path: "/about/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about/" },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "About Capital Generator Co.",
            description: metadata.description || "",
            path: "/about/",
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <Eyebrow className="mt-8">{site.slogan}</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">
          Built for Louisiana homes — without borrowed credentials
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Capital Generator Co. is a residential standby generator company serving South Louisiana,
          with Greater Baton Rouge as the primary market. Request a free consultation to talk
          through your home.
        </p>
      </Section>
      <Section tone="paper">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-navy">What this company is</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              A home-service practice focused on whole-home and essential-circuit standby
              generators, automatic transfer equipment, and the education homeowners need before
              they buy. Request a free consultation and we will follow up about your home.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl text-navy">What we will not invent</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              We do not advertise a license number, insurance certificate, manufacturer
              authorization, finished job gallery, financing program, warranty, public phone
              number, or street address. Those appear only after they are real.
            </p>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className="font-display text-3xl text-navy">Planned manufacturer lineup</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{plannedManufacturerLineup}</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {brands.map((brand) => (
            <li key={brand.slug}>
              <ButtonLink href={brand.path} variant="secondary">
                {brand.name}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <h2 className="font-display text-3xl text-navy">How a typical project is planned</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-5">
          {installationSteps.map((step) => (
            <li key={step.step}>
              <p className="text-xs font-semibold tracking-[0.16em] text-orange uppercase">
                {step.step}
              </p>
              <h3 className="mt-2 font-sans text-base font-bold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand title="If this is the company you want to hear from, say so." leadType="about" />
    </SiteShell>
  );
}
