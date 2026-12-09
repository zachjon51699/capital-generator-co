import Image from "next/image";
import { cn } from "@/lib/utils";

const sizeClass = {
  header: "h-10 w-10 sm:h-14 sm:w-14",
  footer: "h-12 w-12 sm:h-14 sm:w-14",
} as const;

export function Logo({
  className,
  size = "header",
}: {
  className?: string;
  size?: keyof typeof sizeClass;
}) {
  return (
    <Image
      src="/images/capitol-generators-logo.png"
      alt="Capitol Generators"
      width={1024}
      height={1024}
      className={cn("rounded-full object-contain", sizeClass[size], className)}
      sizes={size === "footer" ? "56px" : "(min-width: 640px) 56px, 40px"}
      quality={85}
      loading={size === "header" ? "eager" : "lazy"}
    />
  );
}
