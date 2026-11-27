"use client";

import Link from "next/link";
import type { Route } from "next";
import { pushEvent } from "@/lib/analytics";

export function TrackedTel({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() =>
        pushEvent({
          event: "phone_click",
          page: typeof window === "undefined" ? "" : window.location.pathname,
        })
      }
    >
      {children}
    </a>
  );
}

export function TrackedEmail({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() =>
        pushEvent({
          event: "email_click",
          page: typeof window === "undefined" ? "" : window.location.pathname,
        })
      }
    >
      {children}
    </a>
  );
}

export function TrackedConsultation({
  href,
  children,
  className,
  location,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  location: string;
  onClick?: () => void;
}) {
  const handleClick = () => {
    pushEvent({
      event: "consultation_click",
      page: typeof window === "undefined" ? "" : window.location.pathname,
      cta_location: location,
    });
    onClick?.();
  };

  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} onClick={handleClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href as Route} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
