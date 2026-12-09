import { hasAddress, site } from "@/config/site";

/**
 * Future home for verified reviews, job photos, dealer badges, and license numbers.
 * Renders nothing until the matching flags in site.ts are true — no empty placeholders.
 */
export function TrustSignals() {
  const items: { title: string; body: string }[] = [];

  if (site.trust.testimonialsEnabled) {
    items.push({
      title: "Homeowner reviews",
      body: "Verified comments from completed Capitol Generators installations.",
    });
  }
  if (site.trust.projectGalleryEnabled) {
    items.push({
      title: "Completed installations",
      body: "Photos from jobs Capitol Generators actually finished.",
    });
  }
  if (site.licensing.verified) {
    items.push({
      title: "Licensing",
      body: site.licensing.licenseNumber
        ? `Louisiana contractor license ${site.licensing.licenseNumber}.`
        : "Verified Louisiana contractor licensing.",
    });
  }
  if (hasAddress()) {
    items.push({
      title: "Office",
      body: `${site.contact.addressLine1}, ${site.contact.city}, ${site.contact.state} ${site.contact.postalCode}`.trim(),
    });
  }

  if (!items.length) return null;

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="border border-line bg-white p-6">
          <h3 className="font-sans text-lg font-bold text-navy">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
