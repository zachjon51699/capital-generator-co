import Link from "next/link";

const regions = [
  {
    label: "Greater Baton Rouge",
    mapLabel: "Baton Rouge",
    href: "/service-areas/baton-rouge-la/",
    x: 233.76,
    y: 228.77,
    textX: -12,
    textY: -2,
    anchor: "end" as const,
  },
  {
    label: "Northshore",
    mapLabel: "Northshore",
    href: "/service-areas/covington-la/",
    x: 299.43,
    y: 226.57,
    textX: 13,
    textY: -10,
    anchor: "start" as const,
  },
  {
    label: "New Orleans",
    mapLabel: "New Orleans",
    href: "/service-areas/new-orleans-la/",
    x: 301.31,
    y: 265.34,
    textX: 12,
    textY: 16,
    anchor: "start" as const,
  },
  {
    label: "Lafayette",
    mapLabel: "Lafayette",
    href: "/service-areas/lafayette-la/",
    x: 179.35,
    y: 245.59,
    textX: -12,
    textY: 4,
    anchor: "end" as const,
  },
  {
    label: "Houma / Thibodaux",
    mapLabel: "Houma",
    href: "/service-areas/houma-la/",
    x: 260.65,
    y: 290.94,
    textX: -12,
    textY: 4,
    anchor: "end" as const,
  },
];

const STATE_PATH =
  "M 52.82 40.85 L 232.88 40.85 C 233.27 45.71 237.55 65.12 235.64 75.16 C 233.73 85.20 219.90 101.37 219.37 111.73 C 218.84 122.09 233.03 137.43 231.88 148.31 C 230.73 159.19 214.16 182.84 211.24 188.54 L 321.95 188.54 C 322.33 193.59 321.96 213.38 324.45 221.45 C 326.94 229.52 332.46 237.27 338.21 241.20 C 343.96 245.13 355.65 245.49 361.98 247.06 C 368.31 248.63 377.38 247.85 379.49 251.44 C 381.60 255.03 378.62 263.28 375.74 270.46 C 372.86 277.64 363.61 290.41 360.73 298.26 C 357.85 306.11 359.66 316.62 356.97 321.67 C 354.28 326.72 343.59 328.15 343.21 331.18 C 342.83 334.21 355.62 341.76 354.47 341.42 C 353.32 341.08 342.04 332.01 335.71 328.98 C 329.38 325.95 320.67 322.34 313.19 321.67 C 305.71 321.00 295.74 324.59 286.92 324.59 C 278.10 324.59 265.72 323.24 255.65 321.67 C 245.58 320.10 232.28 316.37 221.25 314.35 C 210.22 312.33 195.23 311.53 183.72 308.50 C 172.21 305.47 157.71 298.64 146.20 294.60 C 134.69 290.56 118.26 284.53 108.67 282.17 C 99.08 279.81 90.75 279.69 83.65 279.24 C 76.55 278.79 65.65 279.24 62.39 279.24 C 62.90 275.06 65.37 251.85 66.76 243.40 C 68.15 234.95 73.76 215.35 74.27 206.82 C 74.78 198.29 72.60 178.36 71.14 170.25 C 69.68 162.14 63.90 145.01 61.76 137.33 C 59.62 129.65 53.86 112.53 52.82 104.42 C 51.78 96.31 52.82 75.26 52.82 67.84 C 52.82 60.42 52.82 44.00 52.82 40.85 Z";

export function LouisianaMap() {
  return (
    <div className="mx-auto max-w-3xl overflow-hidden border border-line bg-white">
      <svg
        viewBox="0 0 440 380"
        className="h-auto w-full"
        role="img"
        aria-labelledby="la-map-title"
      >
        <title id="la-map-title">Louisiana, with South Louisiana service regions marked</title>
        <defs>
          <linearGradient id="la-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eef3f7" />
            <stop offset="100%" stopColor="#dce6ee" />
          </linearGradient>
          <filter id="la-shadow" x="-8%" y="-6%" width="120%" height="124%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#10263d" floodOpacity="0.2" />
          </filter>
          <filter id="la-label" x="-20%" y="-40%" width="140%" height="180%">
            <feDropShadow dx="0" dy="1" stdDeviation="0.7" floodColor="#10263d" floodOpacity="0.9" />
          </filter>
        </defs>
        <style>{`
          .la-region { cursor: pointer; }
          .la-region:hover .la-pin, .la-region:focus-visible .la-pin { fill: #ea6a0c; }
          .la-region:hover .la-label, .la-region:focus-visible .la-label { fill: #fdba74; }
          .la-region:focus { outline: none; }
          .la-region:focus-visible .la-hit { stroke: #f97316; stroke-width: 2; }
        `}</style>
        <rect width="440" height="380" fill="url(#la-water)" />
        <path d={STATE_PATH} fill="#163250" filter="url(#la-shadow)" />
        <ellipse cx="298.18" cy="247.06" rx="20" ry="13.4" fill="#dce6ee" />
        {regions.map((region) => (
          <a key={region.label} href={region.href} className="la-region">
            <circle className="la-hit" cx={region.x} cy={region.y} r="14" fill="transparent" />
            <circle
              className="la-pin"
              cx={region.x}
              cy={region.y}
              r="6.5"
              fill="#F97316"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              className="la-label"
              x={region.x + region.textX}
              y={region.y + region.textY}
              fill="#ffffff"
              fontSize="12"
              fontFamily="var(--font-source-sans), 'Segoe UI', sans-serif"
              fontWeight="600"
              textAnchor={region.anchor}
              filter="url(#la-label)"
            >
              {region.mapLabel}
            </text>
          </a>
        ))}
      </svg>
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
        Dots mark regions, not offices. Capital Generator Co. does not currently list a public
        address.
      </p>
    </div>
  );
}
