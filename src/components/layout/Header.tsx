"use client";

import { useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/Button";
import { TrackedConsultation, TrackedTel } from "@/components/analytics/TrackedLink";
import { primaryNav } from "@/config/navigation";
import { canShowClickToCall, ctas, site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const cta = ctas();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href);
            if (!item.children) {
              return (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  className={cn(
                    "px-3 py-2 font-sans text-sm font-medium text-white/80 hover:text-white",
                    active && "text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <div
                key={item.label}
                className="group relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
                onFocus={() => setOpenMenu(item.label)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    setOpenMenu(null);
                  }
                }}
              >
                <Link
                  href={item.href as Route}
                  className={cn(
                    "px-3 py-2 font-sans text-sm font-medium text-white/80 hover:text-white",
                    active && "text-white",
                  )}
                  aria-expanded={openMenu === item.label}
                  aria-haspopup="true"
                >
                  {item.label}
                </Link>
                <div
                  className={cn(
                    "absolute left-0 top-full z-20 border border-line bg-white p-3 shadow-lg",
                    item.children.length > 6 ? "w-[38rem]" : "w-80",
                    openMenu === item.label
                      ? item.children.length > 6
                        ? "grid grid-cols-2 gap-1"
                        : "block"
                      : "hidden",
                  )}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href as Route}
                      className="block px-3 py-2 hover:bg-paper"
                    >
                      <span className="block font-sans text-sm font-semibold text-navy">
                        {child.label}
                      </span>
                      {child.description ? (
                        <span className="mt-0.5 block text-xs leading-5 text-muted">
                          {child.description}
                        </span>
                      ) : null}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {canShowClickToCall() ? (
            <TrackedTel
              href={site.contact.phoneHref}
              className="whitespace-nowrap font-sans text-xs font-semibold text-white hover:text-orange sm:text-sm"
            >
              {site.contact.phone}
            </TrackedTel>
          ) : null}
          <div className="hidden md:block">
            <TrackedConsultation
              href={cta.nav.href}
              location="header"
              className={buttonClass("primary")}
            >
              {cta.nav.label}
            </TrackedConsultation>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/30 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="font-sans text-xl leading-none">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-navy-800 px-4 py-4 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {primaryNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href as Route}
                    className="block py-2 font-sans text-base font-semibold text-white"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="mb-2 ml-3 border-l border-white/15 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href as Route}
                            className="block py-1.5 text-sm text-white/80"
                            onClick={() => setOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
          {canShowClickToCall() ? (
            <TrackedTel
              href={site.contact.phoneHref}
              className="mt-4 block font-sans text-base font-semibold text-white hover:text-orange"
            >
              Call {site.contact.phone}
            </TrackedTel>
          ) : null}
          <TrackedConsultation
            href={cta.nav.href}
            location="mobile-menu"
            className={cn(buttonClass("primary"), "mt-4 w-full")}
            onClick={() => setOpen(false)}
          >
            {cta.nav.label}
          </TrackedConsultation>
        </div>
      ) : null}
    </header>
  );
}
