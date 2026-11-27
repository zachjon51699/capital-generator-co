import { SiteShell } from "@/components/layout/SiteShell";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { TrackedEmail, TrackedTel } from "@/components/analytics/TrackedLink";
import { Eyebrow, Section } from "@/components/ui/Section";
import { hasEmail, hasPhone, isPrelaunch, site } from "@/config/site";
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Capital Generator Co.",
  description:
    "Contact Capital Generator Co. about planned residential standby generator installation in South Louisiana. Use the interest form until a public phone and email are published.",
  path: "/contact/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact/" },
];

export default function ContactPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Contact Capital Generator Co.",
            description: metadata.description || "",
            path: "/contact/",
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">
              {isPrelaunch() ? "The form is the front door." : "Request a free estimate."}
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted">
              {isPrelaunch()
                ? "We have not published a phone number or mailing address. Registering interest is how we hear from you during pre-launch."
                : "Use the form or the published phone and email to reach the team."}
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-navy">Phone</dt>
                <dd className="mt-1 text-muted">
                  {hasPhone() ? (
                    <TrackedTel href={site.contact.phoneHref}>{site.contact.phone}</TrackedTel>
                  ) : (
                    "Not published yet."
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Email</dt>
                <dd className="mt-1 text-muted">
                  {hasEmail() ? (
                    <TrackedEmail href={`mailto:${site.contact.email}`}>{site.contact.email}</TrackedEmail>
                  ) : (
                    "Not published yet."
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Address</dt>
                <dd className="mt-1 text-muted">No public office is listed.</dd>
              </div>
            </dl>
          </div>
          <LeadForm leadType="contact" />
        </div>
      </Section>
    </SiteShell>
  );
}
