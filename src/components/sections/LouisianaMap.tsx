import Link from "next/link";

const regions = [
  {
    label: "Greater Baton Rouge",
    mapLabel: "Baton Rouge",
    href: "/service-areas/baton-rouge-la/",
    x: 195.2,
    y: 194.8,
    textX: -10,
    textY: 4,
    anchor: "end" as const,
  },
  {
    label: "Northshore",
    mapLabel: "Northshore",
    href: "/service-areas/covington-la/",
    x: 259.0,
    y: 192.8,
    textX: 10,
    textY: -5,
    anchor: "start" as const,
  },
  {
    label: "New Orleans",
    mapLabel: "New Orleans",
    href: "/service-areas/new-orleans-la/",
    x: 260.8,
    y: 228.3,
    textX: 10,
    textY: 13,
    anchor: "start" as const,
  },
  {
    label: "Lafayette",
    mapLabel: "Lafayette",
    href: "/service-areas/lafayette-la/",
    x: 142.3,
    y: 210.2,
    textX: -10,
    textY: 4,
    anchor: "end" as const,
  },
  {
    label: "Houma / Thibodaux",
    mapLabel: "Houma",
    href: "/service-areas/houma-la/",
    x: 221.3,
    y: 251.8,
    textX: -10,
    textY: 4,
    anchor: "end" as const,
  },
];

export function LouisianaMap() {
  return (
    <div className="border border-line bg-white p-4 sm:p-6">
      <svg
        viewBox="0 0 360 320"
        className="mx-auto h-auto w-full max-w-xl"
        role="img"
        aria-labelledby="la-map-title"
      >
        <title id="la-map-title">Louisiana, with South Louisiana service regions marked</title>
        <path
          d="M 19.5 22.8 L 82.8 22.8 L 143.6 22.8 L 194.3 22.8 L 194.0 42.8 L 201.3 58.9 L 194.0 76.3 L 172.7 85.7 L 192.1 105.7 L 164.8 116.5 L 183.0 143.3 L 173.3 158.0 L 252.9 158.0 L 280.8 158.0 L 280.8 178.1 L 292.4 199.5 L 301.5 208.2 L 319.7 210.2 L 336.7 214.3 L 334.9 228.3 L 322.7 248.4 L 313.6 268.5 L 318.5 281.9 L 310.6 297.3 L 301.5 288.6 L 292.4 279.9 L 274.1 278.5 L 252.9 283.9 L 228.6 278.5 L 204.3 279.9 L 177.0 271.9 L 146.6 268.5 L 113.2 255.1 L 82.8 245.1 L 52.4 241.0 L 28.8 241.0 L 31.8 211.6 L 40.3 184.8 L 39.7 151.3 L 31.8 117.8 L 19.5 91.0 L 19.5 54.2 Z"
          fill="#163250"
        />
        <ellipse cx="257.7" cy="211.6" rx="16.7" ry="10.1" fill="#F4F6F8" />
        {regions.map((region) => (
          <a key={region.label} href={region.href}>
            <circle
              cx={region.x}
              cy={region.y}
              r="6"
              fill="#F97316"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x={region.x + region.textX}
              y={region.y + region.textY}
              fill="#F4F6F8"
              stroke="#163250"
              strokeWidth="3"
              paintOrder="stroke"
              fontSize="11"
              fontFamily="sans-serif"
              fontWeight="600"
              textAnchor={region.anchor}
            >
              {region.mapLabel}
            </text>
          </a>
        ))}
      </svg>
      <ul className="mt-4 flex flex-wrap gap-2">
        {regions.map((region) => (
          <li key={region.label}>
            <Link href={region.href} className="text-sm font-semibold text-navy underline">
              {region.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-5 text-muted">
        Dots mark regions, not offices. Capital Generator Co. does not currently list a public
        address.
      </p>
    </div>
  );
}
