import Image from "next/image";
import { cn } from "@/lib/utils";

const sizeClass = {
  header: "h-10 w-auto sm:h-12",
  footer: "h-12 w-auto sm:h-14",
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
      src="/images/capitol-generators-wordmark.png"
      alt="Capitol Generators"
      width={959}
      height={355}
      className={cn("w-auto object-contain", sizeClass[size], className)}
      sizes={size === "footer" ? "200px" : "(min-width: 640px) 192px, 160px"}
      quality={90}
      priority={size === "header"}
    />
  );
}
