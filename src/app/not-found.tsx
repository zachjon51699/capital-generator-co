import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <SiteShell>
      <Section>
        <p className="font-sans text-xs font-semibold tracking-[0.18em] text-orange uppercase">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl text-navy">That page is not published.</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          It may have moved, or it may be a community page that is not live yet. Try the homepage,
          service areas, or the consultation form.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/service-areas/" variant="secondary">
            Service areas
          </ButtonLink>
          <ButtonLink href="/free-consultation/" variant="secondary">
            Request a consultation
          </ButtonLink>
        </div>
      </Section>
      <CtaBand leadType="not-found" />
    </SiteShell>
  );
}
