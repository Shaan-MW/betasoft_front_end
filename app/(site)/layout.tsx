import { Suspense } from "react";
import { LoginReviewPrompt } from "@/components/login-review-prompt";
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
        <LoginReviewPrompt />
      </Suspense>
      <Suspense fallback={null}>
        <SiteFooterGate />
      </Suspense>
    </>
  );
}
