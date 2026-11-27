import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  id,
  tone = "white",
  compact = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "paper" | "navy";
  compact?: boolean;
}) {
  const tones = {
    white: "bg-white text-navy",
    paper: "bg-paper text-navy",
    navy: "bg-navy text-white",
  };

  return (
    <section
      id={id}
      className={cn(
        compact ? "px-4 py-10 sm:px-6 sm:py-12" : "px-4 py-16 sm:px-6 sm:py-20 lg:py-24",
        tones[tone],
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-sans text-xs font-semibold tracking-[0.18em] uppercase text-orange",
        className,
      )}
    >
      {children}
    </p>
  );
}
