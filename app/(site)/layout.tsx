import { Suspense } from "react";
import { SiteFooterGate } from "@/components/site-footer-gate";
import { SiteNavbarFallback, SiteNavbarGate } from "@/components/site-navbar-gate";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<SiteNavbarFallback />}>
        <SiteNavbarGate />
      </Suspense>
      {children}
      <Suspense fallback={null}>
        <SiteFooterGate />
      </Suspense>
    </>
  );
}
