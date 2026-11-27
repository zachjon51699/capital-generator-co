import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { LocationPage } from "@/components/templates/LocationPage";
import { getLocation, publishedLocations } from "@/content/locations";
import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
  return publishedLocations().map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location?.published) return { robots: { index: false, follow: false } };
  return buildMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/service-areas/${location.slug}/`,
    index: location.indexable,
  });
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location?.published) notFound();
  return (
    <SiteShell>
      <LocationPage location={location} />
    </SiteShell>
  );
}
