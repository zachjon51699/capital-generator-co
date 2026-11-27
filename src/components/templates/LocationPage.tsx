import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { ctas } from "@/config/site";
import { getLocation } from "@/content/locations";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd } from "@/lib/seo";
import type { LocationPage as LocationData } from "@/types/content";

export function LocationPage({ location }: { location: LocationData }) {
  const path = `/service-areas/${location.slug}/`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Service areas", path: "/service-areas/" },
    { name: location.name, path },
  ];
  const cta = ctas();
  const nearby = location.nearby
    .map((slug) => getLocation(slug))
    .filter((item): item is LocationData => Boolean(item?.published));

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: location.metaTitle, description: location.metaDescription, path }),
          serviceJsonLd({
            name: `Residential generator installation in ${location.name}`,
            description: location.metaDescription,
            path,
          }),
          breadcrumbJsonLd(crumbs),
          faqJsonLd(location.faqs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <Eyebrow className="mt-8">
          {location.status === "planned" ? "Planned service area" : "Service area"} · {location.parish}
        </Eyebrow>
        <h1 className="mt-3 max-w-4xl font-display text-4xl text-navy sm:text-5xl">
          Generator installation in {location.name}, Louisiana
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{location.summary}</p>
        <div className="mt-6 inline-block border border-line bg-paper px-4 py-2 text-sm text-navy">
          Status: {location.status === "planned" ? "Planned — not currently installing" : "Active"}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={cta.primary.href}>{cta.primary.label}</ButtonLink>
          <ButtonLink href="/generators/sizing/" variant="secondary">
            Generator sizing
          </ButtonLink>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-2">
          <article>
            <h2 className="font-display text-3xl text-navy">Weather and outages</h2>
            <p className="mt-4 text-base leading-7 text-muted">{location.weather}</p>
          </article>
          <article>
            <h2 className="font-display text-3xl text-navy">Why homeowners look at backup power</h2>
            <p className="mt-4 text-base leading-7 text-muted">{location.backupBenefits}</p>
          </article>
          <article>
            <h2 className="font-display text-3xl text-navy">Sizing in {location.name}</h2>
            <p className="mt-4 text-base leading-7 text-muted">{location.sizingNotes}</p>
          </article>
          <article>
            <h2 className="font-display text-3xl text-navy">Cost factors</h2>
            <p className="mt-4 text-base leading-7 text-muted">{location.costFactors}</p>
          </article>
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-3xl text-navy">Permitting notes</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{location.permitting}</p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">
          Capital Generator Co. plans to represent Generac, Briggs & Stratton, and Kohler. Until
          those dealer relationships exist, any brand mention on this site is informational only.
        </p>
      </Section>

      {nearby.length ? (
        <Section tone="paper">
          <h2 className="font-display text-3xl text-navy">Nearby planned communities</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {nearby.map((item) => (
              <ButtonLink key={item.slug} href={`/service-areas/${item.slug}/`} variant="secondary">
                {item.name}
              </ButtonLink>
            ))}
          </div>
        </Section>
      ) : null}

      <Section>
        <h2 className="font-display text-3xl text-navy">Questions about {location.name}</h2>
        <div className="mt-6 max-w-3xl">
          <FaqList items={location.faqs} />
        </div>
      </Section>

      <CtaBand
        title={`Register interest for ${location.name}`}
        leadType={`location-${location.slug}`}
      />
    </>
  );
}
