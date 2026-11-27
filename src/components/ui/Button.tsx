import Link from "next/link";
import type { Route } from "next";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-orange text-white hover:bg-orange-hover focus-visible:outline-offset-4",
  secondary:
    "border border-navy/20 bg-white text-navy hover:border-navy hover:bg-paper",
  ghost:
    "border border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10",
  navy: "bg-navy text-white hover:bg-navy-700",
} as const;

export function buttonClass(
  variant: keyof typeof variants = "primary",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 px-5 py-3 text-center font-sans text-sm font-semibold tracking-wide transition-colors",
    variants[variant],
    className,
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href as Route} className={buttonClass(variant, className)} onClick={onClick}>
      {children}
    </Link>
  );
}
