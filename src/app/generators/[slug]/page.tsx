import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServicePage } from "@/components/templates/ServicePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getBrand } from "@/content/brands";
import { services } from "@/content/services";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import type { Metadata } from "next";

const generatorPages = services.filter((service) => service.path.startsWith("/generators/"));

export function generateStaticParams() {
  return [
    ...generatorPages.map((service) => ({ slug: service.slug })),
    { slug: "generac" },
    { slug: "briggs-stratton" },
    { slug: "kohler" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = generatorPages.find((item) => item.slug === slug);
  if (service) {
    return buildMetadata({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    });
  }
  const brand = getBrand(slug);
  if (brand) {
    return buildMetadata({
      title: brand.metaTitle,
      description: brand.metaDescription,
      path: brand.path,
      index: false,
    });
  }
  return {};
}

export default async function GeneratorSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = generatorPages.find((item) => item.slug === slug);
  if (service) {
    return (
      <SiteShell>
        <ServicePage service={service} />
      </SiteShell>
    );
  }

  const brand = getBrand(slug);
  if (!brand) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Generators", path: "/generators/whole-home/" },
    { name: brand.name, path: brand.path },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={webPageJsonLd({
          name: brand.h1,
          description: brand.metaDescription,
          path: brand.path,
        })}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <p className="mt-6 border border-line bg-paper px-4 py-3 text-sm text-navy">
          Educational page — not an authorized dealer listing. This URL is noindexed until a
          verified manufacturer relationship exists.
        </p>
        <Eyebrow className="mt-8">Manufacturer overview</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-navy">{brand.h1}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{brand.lede}</p>
        <div className="prose-cgc mt-8 max-w-3xl">
          {brand.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}
