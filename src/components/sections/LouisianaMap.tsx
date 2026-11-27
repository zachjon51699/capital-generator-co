import Link from "next/link";
import type { Route } from "next";

const regions = [
  { label: "Greater Baton Rouge", href: "/service-areas/baton-rouge-la/", x: 118, y: 92 },
  { label: "Northshore", href: "/service-areas/covington-la/", x: 168, y: 58 },
  { label: "New Orleans", href: "/service-areas/new-orleans-la/", x: 176, y: 108 },
  { label: "Lafayette", href: "/service-areas/lafayette-la/", x: 72, y: 108 },
  { label: "Houma / Thibodaux", href: "/service-areas/houma-la/", x: 138, y: 132 },
];

export function LouisianaMap() {
  return (
    <div className="border border-line bg-white p-4 sm:p-6">
      <svg viewBox="0 0 240 180" className="h-auto w-full" role="img" aria-labelledby="la-map-title">
        <title id="la-map-title">Planned South Louisiana service regions</title>
        <path
          d="M18 44h70l8-18h48l14 18 36-8 28 22v18l-18 14 8 28-22 16-18 28H92l-20-22-28-6-18-24 4-32z"
          fill="#163250"
        />
        <path d="M88 26l12 20h-28z" fill="#1c4066" />
        {regions.map((region) => (
          <g key={region.label}>
            <circle cx={region.x} cy={region.y} r="5" fill="#F97316" />
            <text x={region.x + 8} y={region.y + 4} fill="#F4F6F8" fontSize="10" fontFamily="sans-serif">
              {region.label}
            </text>
          </g>
        ))}
      </svg>
      <ul className="mt-4 flex flex-wrap gap-2">
        {regions.map((region) => (
          <li key={region.label}>
            <Link href={region.href as Route} className="text-sm font-semibold text-navy underline">
              {region.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-5 text-muted">
        Dots mark planned regions, not offices. Capital Generator Co. does not currently list a
        public address.
      </p>
    </div>
  );
}
