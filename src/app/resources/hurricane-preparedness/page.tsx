import { SiteShell } from "@/components/layout/SiteShell";
import { ServicePage } from "@/components/templates/ServicePage";
import { getServiceBySlug } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getServiceBySlug("hurricane-preparedness")!;

export const metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
  ogImage: service.image,
});

export default function HurricanePage() {
  return (
    <SiteShell>
      <ServicePage service={service} />
    </SiteShell>
  );
}
