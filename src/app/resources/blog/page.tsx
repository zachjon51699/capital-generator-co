import Link from "next/link";
import type { Route } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow, Section } from "@/components/ui/Section";
import { articleCategories, articles } from "@/content/articles";
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Generator Guides for Louisiana Homeowners | Capital Generator Co.",
  description:
    "Educational articles on whole-home generator cost, sizing, fuel, hurricane prep, transfer switches, and maintenance for South Louisiana homeowners.",
  path: "/resources/blog/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Resources", path: "/resources/buying-guide/" },
  { name: "Blog", path: "/resources/blog/" },
];

export default function BlogIndexPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Generator Guides",
            description: metadata.description || "",
            path: "/resources/blog/",
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <Eyebrow className="mt-8">Resources</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">Guides for homeowners</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Original, homeowner-focused articles. Estimates are labeled as variables. We do not
          fabricate statistics, prices, or completed-job stories.
        </p>
      </Section>
      <Section tone="paper">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article.slug} className="border border-line bg-white p-6">
              <p className="font-sans text-xs font-semibold tracking-[0.16em] text-orange uppercase">
                {articleCategories[article.category]}
              </p>
              <h2 className="mt-2 font-display text-2xl text-navy">
                <Link href={`/resources/blog/${article.slug}/` as Route} className="hover:text-orange">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">{article.lede}</p>
              <p className="mt-4 text-xs text-muted">
                {article.updatedAt} · {article.readMinutes} min
              </p>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand leadType="blog-index" />
    </SiteShell>
  );
}
