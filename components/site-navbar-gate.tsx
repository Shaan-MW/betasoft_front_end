"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";

function hideNavbar(pathname: string) {
  return pathname === "/login" || pathname === "/join";
}

export function SiteNavbarFallback() {
  const pathname = usePathname();
  if (hideNavbar(pathname)) {
    return null;
  }
  return (
    <div
      className="h-16 border-b-0 bg-gradient-to-b from-[#efe9dd]/80 via-[#efe9dd]/35 to-transparent"
      aria-hidden="true"
    />
  );
}

export function SiteNavbarGate() {
  const pathname = usePathname();
  if (hideNavbar(pathname)) {
    return null;
  }
  return <Navbar />;
}
