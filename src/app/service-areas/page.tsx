import { SiteShell } from "@/components/layout/SiteShell";
import { LouisianaMap } from "@/components/sections/LouisianaMap";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { locationsByRegion } from "@/content/locations";
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "South Louisiana Service Areas | Capital Generator Co.",
  description:
    "Planned residential generator installation coverage across Greater Baton Rouge, the Northshore, New Orleans, Lafayette, Houma, and Thibodaux.",
  path: "/service-areas/",
});

export default function ServiceAreasPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Service areas", path: "/service-areas/" },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "South Louisiana Service Areas",
            description: metadata.description || "",
            path: "/service-areas/",
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <Eyebrow className="mt-8">Planned coverage</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">
          Service areas in South Louisiana
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Greater Baton Rouge is the primary planned market. Secondary planned markets include the
          Northshore, Greater New Orleans, Lafayette and Acadiana, and Houma–Thibodaux. Dots on the
          map are regions, not offices.
        </p>
      </Section>
      <Section tone="paper">
        <LouisianaMap />
      </Section>
      {locationsByRegion().map((region) => (
        <Section key={region.id} tone={region.id === "northshore" || region.id === "lafayette" ? "paper" : "white"}>
          <h2 className="font-display text-3xl text-navy">{region.name}</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{region.summary}</p>
          <div className="mt-6">
            <h3 className="font-sans text-sm font-bold tracking-[0.14em] text-navy uppercase">
              Published city pages
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {region.cities
                .filter((city) => city.published)
                .map((city) => (
                  <ButtonLink key={city.slug} href={`/service-areas/${city.slug}/`} variant="secondary">
                    {city.name}
                  </ButtonLink>
                ))}
            </div>
          </div>
          <div className="mt-8">
            <h3 className="font-sans text-sm font-bold tracking-[0.14em] text-navy uppercase">
              Additional planned communities
            </h3>
            <p className="mt-2 text-sm text-muted">
              Unique pages will publish when local content is ready. These names are on the
              architecture, not in the sitemap.
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
              {region.cities
                .filter((city) => !city.published)
                .map((city) => city.name)
                .join(" · ")}
            </p>
          </div>
        </Section>
      ))}
      <CtaBand title="Tell us which community you call home." leadType="service-areas" />
    </SiteShell>
  );
}
