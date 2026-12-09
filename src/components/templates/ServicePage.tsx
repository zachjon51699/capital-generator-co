import Image from "next/image";
import { FaqList } from "@/components/ui/FaqList";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ctas } from "@/config/site";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import { CostBreakdown } from "@/components/ui/CostBreakdown";
import { TrackedConsultation } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/Button";
import type { ServicePage as ServicePageData } from "@/types/content";

export function ServicePage({ service }: { service: ServicePageData }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: service.navGroup === "generators" ? "Generators" : service.navGroup === "services" ? "Services" : "Resources", path: service.path },
    { name: service.title, path: service.path },
  ];
  const cta = ctas();

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: service.h1, description: service.metaDescription, path: service.path }),
          serviceJsonLd({ name: service.title, description: service.metaDescription, path: service.path }),
          breadcrumbJsonLd(crumbs),
          faqJsonLd(service.faqs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Residential standby generators</Eyebrow>
            <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">{service.h1}</h1>
            <p className="mt-5 text-lg leading-8 text-muted">{service.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TrackedConsultation
                href="#register"
                location={`service-hero-${service.slug}`}
                className={buttonClass("primary")}
              >
                {cta.primary.label}
              </TrackedConsultation>
              <ButtonLink href={cta.secondary.href} variant="secondary">
                {cta.secondary.label}
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-paper">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </Section>

      <CtaBand leadType={service.slug} />

      <Section tone="paper">
        <div className="grid gap-6 md:grid-cols-3">
          {service.benefits.map((benefit) => (
            <article key={benefit.title} className="border border-line bg-white p-6">
              <h2 className="font-sans text-lg font-bold text-navy">{benefit.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{benefit.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="prose-cgc max-w-3xl">
          {service.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
        {service.slug === "installation-cost" ? <CostBreakdown /> : null}
        {service.related.length ? (
          <div className="mt-10 flex flex-wrap gap-3">
            {service.related.map((item) => (
              <ButtonLink key={item.href} href={item.href} variant="secondary">
                {item.label}
              </ButtonLink>
            ))}
          </div>
        ) : null}
      </Section>

      <Section tone="paper">
        <h2 className="font-display text-3xl text-navy">Questions homeowners ask</h2>
        <div className="mt-6 max-w-3xl">
          <FaqList items={service.faqs} />
        </div>
      </Section>

    </>
  );
}
