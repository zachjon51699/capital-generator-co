import { Suspense } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LandingHeader } from "@/components/layout/LandingHeader";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";
import { CtaBand } from "@/components/ui/CtaBand";

export function SiteShell({
  children,
  minimal = false,
  showLeadForm = true,
}: {
  children: React.ReactNode;
  minimal?: boolean;
  showLeadForm?: boolean;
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
        <Suspense fallback={<div className="h-[4.25rem] bg-navy" aria-hidden="true" />}>
          <Header />
        </Suspense>
      )}
      <div id="main" className="pb-24 md:pb-0">
        {showLeadForm ? <CtaBand leadType="page-top" /> : null}
        {children}
      </div>
      {minimal ? null : <Footer />}
      <StickyMobileCta />
    </>
  );
}
