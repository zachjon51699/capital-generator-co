import Image from "next/image";
import { FaqList } from "@/components/ui/FaqList";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { articleCategories, relatedArticles } from "@/content/articles";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";
import type { Article } from "@/types/content";

export function ArticlePage({ article }: { article: Article }) {
  const path = `/resources/blog/${article.slug}/`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources/buying-guide/" },
    { name: "Blog", path: "/resources/blog/" },
    { name: article.title, path },
  ];
  const related = relatedArticles(article.slug);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: article.title, description: article.metaDescription, path }),
          articleJsonLd({
            title: article.title,
            description: article.metaDescription,
            path,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            image: article.image,
          }),
          ...(article.faqs ? [faqJsonLd(article.faqs)] : []),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <Section>
        <Breadcrumbs items={crumbs} />
        <Eyebrow className="mt-8">{articleCategories[article.category]}</Eyebrow>
        <h1 className="mt-3 max-w-4xl font-display text-4xl text-navy sm:text-5xl">{article.title}</h1>
        <p className="mt-4 text-sm text-muted">
          Updated {article.updatedAt} · {article.readMinutes} min read
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{article.lede}</p>
        <div className="relative mt-8 aspect-[16/9] max-w-4xl overflow-hidden bg-paper">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
            priority
          />
        </div>
      </Section>

      <CtaBand leadType={`article-${article.slug}`} />

      <Section>
        <div className="prose-cgc max-w-3xl">
          {article.sections.map((section) => (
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
        {article.sources?.length ? (
          <div className="mt-10 max-w-3xl text-sm text-muted">
            <h2 className="font-sans text-base font-bold text-navy">Sources</h2>
            <ul className="mt-3 space-y-1">
              {article.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} rel="noopener noreferrer" className="underline">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Section>

      {article.faqs?.length ? (
        <Section tone="paper">
          <h2 className="font-display text-3xl text-navy">Questions</h2>
          <div className="mt-6 max-w-3xl">
            <FaqList items={article.faqs} />
          </div>
        </Section>
      ) : null}

      {related.length ? (
        <Section>
          <h2 className="font-display text-3xl text-navy">Related reading</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {related.map((item) => (
              <ButtonLink key={item.slug} href={`/resources/blog/${item.slug}/`} variant="secondary">
                {item.title}
              </ButtonLink>
            ))}
          </div>
        </Section>
      ) : null}

    </>
  );
}
