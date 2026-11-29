import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  markClassName,
  inverted = false,
}: {
  className?: string;
  markClassName?: string;
  inverted?: boolean;
}) {
  const text = inverted ? "text-white" : "text-navy";
  const sub = inverted ? "text-white/70" : "text-muted";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 40 40"
        className={cn("h-9 w-9 shrink-0", markClassName)}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="2" fill="#10263D" />
        <path
          d="M8 24.5 20 12.5 32 24.5V30H8z"
          fill="none"
          stroke="#F4F6F8"
          strokeWidth="1.75"
        />
        <path
          d="M20 18.2v8.3M16.8 22.4h6.4"
          stroke="#F97316"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
      <span className="flex min-w-0 flex-col leading-none">
        <span className={cn("font-sans text-[0.9rem] font-bold tracking-tight whitespace-nowrap sm:text-[0.95rem]", text)}>
          {site.name}
        </span>
        <span className={cn("mt-1 hidden font-sans text-[0.68rem] tracking-[0.14em] uppercase sm:block", sub)}>
          Power When It Matters Most
        </span>
      </span>
    </span>
  );
}
