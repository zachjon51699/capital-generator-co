import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  id,
  tone = "white",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "paper" | "navy";
}) {
  const tones = {
    white: "bg-white text-navy",
    paper: "bg-paper text-navy",
    navy: "bg-navy text-white",
  };

  return (
    <section id={id} className={cn("px-4 py-16 sm:px-6 sm:py-20 lg:py-24", tones[tone], className)}>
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
