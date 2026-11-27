import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { LouisianaMap } from "@/components/sections/LouisianaMap";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { Eyebrow, Section } from "@/components/ui/Section";
import { ctas, site } from "@/config/site";
import { brands, plannedManufacturerLineup } from "@/content/brands";
import { homepageFaqs } from "@/content/faqs";
import { publishedLocations } from "@/content/locations";
import { benefits, installationSteps } from "@/content/process";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Whole-Home Generator Installation in Louisiana | Capital Generator Co.",
  description:
    "Whole-home generator installation for South Louisiana homes. Learn standby generator sizing, installation costs, and backup power options with Capital Generator Co.",
  path: "/",
});

export default function HomePage() {
  const cta = ctas();

  return (
    <SiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Whole-Home Generator Installation in Louisiana",
            description: metadata.description || "",
            path: "/",
          }),
          faqJsonLd(homepageFaqs),
        ]}
      />
      <section className="relative min-h-[34rem] overflow-hidden bg-navy sm:min-h-[40rem]">
        <Image
          src="/images/hero-standby-louisiana-home.jpg"
          alt="Whole-home generator installation: a residential standby generator on a concrete pad beside a brick Louisiana home"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-end px-4 py-16 sm:min-h-[40rem] sm:px-6 sm:py-24">
          <Eyebrow>{site.slogan}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-white sm:text-6xl">
            Whole-Home Generator Installation for Louisiana Homes.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
            Whole-home generator installation for unexpected outages — standby systems designed to
            keep your family comfortable, connected, and protected through South Louisiana heat and
            storms.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#register">{cta.primary.label}</ButtonLink>
            <ButtonLink href={cta.secondary.href} variant="ghost">
              {cta.secondary.label}
            </ButtonLink>
          </div>
          <p className="mt-6 max-w-xl text-sm text-white/70">
            Serving homeowners across Greater Baton Rouge and South Louisiana. Request a free
            consultation to talk through your home, fuel, and backup-power options.
          </p>
        </div>
      </section>

      <CtaBand leadType="home" />

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => (
            <article key={item.title} className="border-t-2 border-orange pt-5">
              <h2 className="font-sans text-lg font-bold text-navy">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden bg-white">
            <Image
              src="/images/standby-generator-closeup.jpg"
              alt="Close-up of a beige home standby generator on a concrete pad"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <Eyebrow>Whole-home solutions</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">
              Whole-home generator installation that starts without you
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              A portable generator is a tool you operate. Whole-home generator installation is a
              standby system built into the house: outdoor equipment, piped fuel, and an automatic
              transfer switch that isolates the utility before the generator feeds selected circuits.
            </p>
            <ul className="mt-5 space-y-2 text-sm leading-6 text-muted">
              <li>Automatic startup after the transfer switch sees a utility outage.</li>
              <li>Natural gas or propane — chosen from the property, not a brand preference.</li>
              <li>Whole-home coverage only when the load, fuel, and service capacity support it.</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/generators/standby/" variant="secondary">
                Standby generators
              </ButtonLink>
              <ButtonLink href="/services/automatic-transfer-switches/" variant="secondary">
                Transfer switches
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Eyebrow>Planned manufacturer lineup</Eyebrow>
        <h2 className="mt-3 max-w-3xl font-display text-3xl text-navy sm:text-4xl">
          Generac, Briggs & Stratton, and Kohler
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{plannedManufacturerLineup}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {brands.map((brand) => (
            <article key={brand.slug} className="border border-line">
              <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                <Image
                  src={brand.image}
                  alt={brand.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h3 className="font-sans text-lg font-bold text-navy">{brand.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Planned representation at launch. Educational page — not an authorized dealer
                  listing.
                </p>
                <ButtonLink href={brand.path} variant="secondary" className="mt-4">
                  {brand.name} overview
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">
          Photographs are stock-style images of equipment of this type, not official manufacturer
          photography and not completed Capital Generator Co. installations.
        </p>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Generator sizing</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">
              Never size a Louisiana house by square footage alone
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Air conditioning, well or sewer equipment, appliances, and the electrical service
              rating decide whether backup power feels like the house you live in. Two homes with
              the same floor plan can need different machines.
            </p>
            <ButtonLink href="/generators/sizing/" className="mt-6" variant="navy">
              How sizing works
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/home-kitchen-evening.jpg"
              alt="Lit kitchen at dusk, standing in for the household loads a generator may need to carry"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <Eyebrow>Why Capital Generator Co.</Eyebrow>
        <h2 className="mt-3 max-w-3xl font-display text-3xl text-navy sm:text-4xl">
          A South Louisiana practice, built in the open
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="bg-white p-6">
            <h3 className="font-sans text-lg font-bold text-navy">Honest about status</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              We do not invent licenses, dealer badges, reviews, phone numbers, or job photos. When
              those exist, they will be verified here.
            </p>
          </article>
          <article className="bg-white p-6">
            <h3 className="font-sans text-lg font-bold text-navy">Education before a pitch</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Sizing, cost factors, fuel, and hurricane-season planning are documented so you can
              shop this category with a sharper list — including if you hire someone else this year.
            </p>
          </article>
          <article className="bg-white p-6">
            <h3 className="font-sans text-lg font-bold text-navy">Regional on purpose</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Greater Baton Rouge is the primary market, with secondary coverage
              across the Northshore, New Orleans, Lafayette, Houma, and Thibodaux.
            </p>
          </article>
        </div>
      </Section>

      <Section>
        <Eyebrow>Installation process</Eyebrow>
        <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">Five steps from consultation to startup</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {installationSteps.map((step) => (
            <li key={step.step} className="border-t border-line pt-5">
              <p className="font-sans text-xs font-semibold tracking-[0.18em] text-orange uppercase">
                Step {step.step}
              </p>
              <h3 className="mt-2 font-sans text-base font-bold text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Service areas</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">
              Service areas across South Louisiana
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Greater Baton Rouge is the primary market, with coverage across the Northshore, New
              Orleans, Lafayette, Houma, and Thibodaux. Cities with full local pages are listed
              first. Additional communities publish as unique content is ready.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {publishedLocations().map((location) => (
                <ButtonLink
                  key={location.slug}
                  href={`/service-areas/${location.slug}/`}
                  variant="secondary"
                  className="!px-3 !py-2 text-sm"
                >
                  {location.name}
                </ButtonLink>
              ))}
            </div>
            <ButtonLink href="/service-areas/" className="mt-6" variant="navy">
              All service areas
            </ButtonLink>
          </div>
          <LouisianaMap />
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-3xl text-navy sm:text-4xl">Questions before you register</h2>
        <div className="mt-8 max-w-3xl">
          <FaqList items={homepageFaqs} />
        </div>
      </Section>

    </SiteShell>
  );
}
