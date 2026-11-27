import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServicePage } from "@/components/templates/ServicePage";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const servicePages = services.filter((service) => service.path.startsWith("/services/"));

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: service.path,
  });
}

export default async function ServiceSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();
  return (
    <SiteShell>
      <ServicePage service={service} />
    </SiteShell>
  );
}
