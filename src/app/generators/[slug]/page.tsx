import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServicePage } from "@/components/templates/ServicePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { getBrand } from "@/content/brands";
import { services } from "@/content/services";
import { ctas } from "@/config/site";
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
  const cta = ctas();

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
          Planned representation — not an authorized dealer listing. This URL is noindexed until a
          verified manufacturer relationship exists.
        </p>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Manufacturer overview</Eyebrow>
            <h1 className="mt-3 font-display text-4xl text-navy">{brand.h1}</h1>
            <p className="mt-5 text-lg leading-8 text-muted">{brand.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={cta.primary.href}>{cta.primary.label}</ButtonLink>
              <ButtonLink href="/generators/standby/" variant="secondary">
                Standby generators
              </ButtonLink>
            </div>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden bg-paper">
            <Image
              src={brand.image}
              alt={brand.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <figcaption className="sr-only">
              Stock-style photograph of equipment of this type. Not an official manufacturer image
              and not a Capital Generator Co. installation.
            </figcaption>
          </figure>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">
          Stock-style photograph of equipment of this type. Not an official manufacturer image and
          not a completed Capital Generator Co. installation.
        </p>
      </Section>
      <CtaBand leadType={`brand-${brand.slug}`} />
      <Section>
        <div className="prose-cgc max-w-3xl">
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
