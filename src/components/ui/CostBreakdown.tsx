import { site } from "@/config/site";

const buckets = [
  {
    item: "Generator equipment",
    notes: "Kilowatt class, enclosure, battery, monitoring, and load-management accessories.",
  },
  {
    item: "Automatic transfer switch",
    notes: "Whole-panel, service-entrance, or managed-circuit designs matched to the existing service.",
  },
  {
    item: "Pad and placement",
    notes: "Concrete or manufacturer base, drainage, clearances, and access for setting the unit.",
  },
  {
    item: "Electrical work",
    notes: "Feeder, grounding, panel space, and any service upgrade required for a legal transfer.",
  },
  {
    item: "Fuel piping",
    notes: "Natural-gas meter and pipe sizing, or a propane tank, regulator, and line to the generator.",
  },
  {
    item: "Permits and inspections",
    notes: "Parish or city electrical permits, and gas or mechanical approvals when new piping is involved.",
  },
  {
    item: "Startup and orientation",
    notes: "Commissioning, owner walkthrough, and the exercise schedule the household will actually keep.",
  },
] as const;

export function CostBreakdown() {
  const published = site.pricing.publishedRanges && site.pricing.ranges.length > 0;
  const rows = published
    ? site.pricing.ranges
    : buckets.map((bucket) => ({ item: bucket.item, notes: bucket.notes, range: "" }));

  return (
    <div className="mt-10 overflow-x-auto border border-line">
      <table className="min-w-full text-left text-sm">
        <caption className="border-b border-line bg-paper px-4 py-3 text-left font-sans text-sm font-semibold text-navy">
          What a whole-home generator installation quote usually includes
        </caption>
        <thead className="bg-paper text-navy">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              Cost bucket
            </th>
            {published ? (
              <th scope="col" className="px-4 py-3 font-semibold">
                Verified range
              </th>
            ) : null}
            <th scope="col" className="px-4 py-3 font-semibold">
              What moves the number
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.item} className="border-t border-line">
              <th scope="row" className="px-4 py-3 font-semibold text-navy">
                {row.item}
              </th>
              {published ? <td className="px-4 py-3 text-muted">{row.range}</td> : null}
              <td className="px-4 py-3 text-muted">{row.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {published ? null : (
        <p className="border-t border-line px-4 py-3 text-xs leading-5 text-muted">
          Dollar ranges publish here only after Capitol Generators has documented, completed
          installations to base them on. Request a quote for the house you actually have.
        </p>
      )}
    </div>
  );
}
