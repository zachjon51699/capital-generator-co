import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ArticlePage } from "@/components/templates/ArticlePage";
import { articles, getArticle } from "@/content/articles";
import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/resources/blog/${article.slug}/`,
    type: "article",
    ogImage: article.image,
  });
}

export default async function ArticleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return (
    <SiteShell>
      <ArticlePage article={article} />
    </SiteShell>
  );
}
