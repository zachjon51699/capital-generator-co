import { Suspense } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LandingHeader } from "@/components/layout/LandingHeader";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";

export function SiteShell({
  children,
  minimal = false,
}: {
  children: React.ReactNode;
  minimal?: boolean;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <AnnouncementBar />
      {minimal ? (
        <LandingHeader />
      ) : (
        <Suspense fallback={<div className="h-16 bg-navy sm:h-20" aria-hidden="true" />}>
          <Header />
        </Suspense>
      )}
      <div id="main" className="pb-24 md:pb-0">
        {children}
      </div>
      {minimal ? null : <Footer />}
      <StickyMobileCta />
    </>
  );
}
