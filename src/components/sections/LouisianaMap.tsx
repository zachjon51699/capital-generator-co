import Link from "next/link";

const MAP_WIDTH = 900;
const MAP_HEIGHT = 780;

const regions = [
  {
    label: "Greater Baton Rouge",
    mapLabel: "Baton Rouge",
    href: "/service-areas/baton-rouge-la/",
    x: 505.46,
    y: 475.57,
    textX: -12,
    textY: -4,
    anchor: "end" as const,
  },
  {
    label: "Northshore",
    mapLabel: "Northshore",
    href: "/service-areas/covington-la/",
    x: 651.48,
    y: 471.82,
    textX: 13,
    textY: -10,
    anchor: "start" as const,
  },
  {
    label: "New Orleans",
    mapLabel: "New Orleans",
    href: "/service-areas/new-orleans-la/",
    x: 655.32,
    y: 553.63,
    textX: 12,
    textY: 18,
    anchor: "start" as const,
  },
  {
    label: "Lafayette",
    mapLabel: "Lafayette",
    href: "/service-areas/lafayette-la/",
    x: 393.61,
    y: 511.04,
    textX: 0,
    textY: -16,
    anchor: "middle" as const,
  },
  {
    label: "Houma / Thibodaux",
    mapLabel: "Houma",
    href: "/service-areas/houma-la/",
    x: 568.28,
    y: 609.06,
    textX: -12,
    textY: 4,
    anchor: "end" as const,
  },
];

export function LouisianaMap() {
  return (
    <div className="mx-auto max-w-3xl overflow-hidden border border-line bg-white">
      <div className="relative">
        <img
          src="/images/louisiana-service-map.svg"
          alt=""
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          className="h-auto w-full"
        />
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-labelledby="la-map-title"
        >
          <title id="la-map-title">Map of Louisiana, with South Louisiana service regions marked</title>
          <defs>
            <filter id="la-label" x="-20%" y="-40%" width="140%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="1.6" floodColor="#ffffff" floodOpacity="1" />
            </filter>
          </defs>
          <style>{`
            .la-region { cursor: pointer; }
            .la-region:hover .la-pin, .la-region:focus-visible .la-pin { fill: #ea6a0c; }
            .la-region:hover .la-label, .la-region:focus-visible .la-label { fill: #ea6a0c; }
            .la-region:focus { outline: none; }
            .la-region:focus-visible .la-hit { stroke: #f97316; stroke-width: 2; }
          `}</style>
          {regions.map((region) => (
            <a key={region.label} href={region.href} className="la-region">
              <circle className="la-hit" cx={region.x} cy={region.y} r="16" fill="transparent" />
              <circle
                className="la-pin"
                cx={region.x}
                cy={region.y}
                r="7"
                fill="#F97316"
                stroke="#ffffff"
                strokeWidth="2.25"
              />
              <text
                className="la-label"
                x={region.x + region.textX}
                y={region.y + region.textY}
                fill="#10263D"
                fontSize="13"
                fontFamily="var(--font-source-sans), 'Segoe UI', sans-serif"
                fontWeight="700"
                textAnchor={region.anchor}
                filter="url(#la-label)"
              >
                {region.mapLabel}
              </text>
            </a>
          ))}
        </svg>
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line px-4 py-3 sm:px-5">
        {regions.map((region) => (
          <li key={region.label}>
            <Link
              href={region.href}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-orange"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-orange" aria-hidden="true" />
              {region.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="border-t border-line px-4 py-3 text-xs leading-5 text-muted sm:px-5">
        Dots mark regions, not offices. Capitol Generators does not currently list a public
        address.
      </p>
    </div>
  );
}
