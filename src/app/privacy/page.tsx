import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Capital Generator Co. collects and uses information submitted through this website.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <SiteShell>
      <Section>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy/" },
          ]}
        />
        <h1 className="mt-8 font-display text-4xl text-navy">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted">Last updated November 27, 2026</p>
      </Section>
      <CtaBand leadType="privacy" />
      <Section>
        <div className="prose-cgc max-w-3xl">
          <p>
            {site.name} (“we”) operates {site.domain}. This policy describes information collected
            through the website and interest forms. It is not legal advice.
          </p>
          <h2>Information you provide</h2>
          <p>
            When you submit a form we collect the fields you enter: name, phone, email, ZIP, and
            optional home details, timeline, and comments. We also store the page you submitted
            from and marketing attribution parameters (UTM fields, gclid, gbraid, wbraid, referrer)
            so we can understand which materials led to the request.
          </p>
          <h2>How we use it</h2>
          <p>
            We use that information to follow up about the residential generator consultation you
            requested, and to operate and improve the site. We do not sell personal information.
          </p>
          <h2>Processors</h2>
          <p>
            If a GoHighLevel webhook is configured, form submissions are sent to that CRM. Analytics
            tags (Google Tag Manager, GA4, Google Ads, Meta Pixel) may run when those IDs are
            configured. Analytics events such as <code>lead_submit</code> do not include your name,
            email, or phone.
          </p>
          <h2>Retention and choices</h2>
          <p>
            You may ask us to delete or correct your interest-list information by writing through
            the contact form and stating the request. We will honor that request using the contact
            details we have. Do not submit someone else’s information without permission.
          </p>
          <h2>Children</h2>
          <p>This site is intended for adults considering home backup power, not for children.</p>
        </div>
      </Section>
    </SiteShell>
  );
}
