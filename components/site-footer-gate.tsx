"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/landing-lower";

export function SiteFooterGate() {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/join") {
    return null;
  }
  return <SiteFooter />;
}
