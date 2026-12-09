import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function LandingHeader() {
  return (
    <header className="bg-navy">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>
        <Link href="/privacy/" className="font-sans text-sm text-white/80 hover:text-white">
          Privacy
        </Link>
      </div>
    </header>
  );
}
