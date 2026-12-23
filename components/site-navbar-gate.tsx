"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";

function hideNavbar(pathname: string) {
  return pathname === "/login" || pathname === "/join";
}

export function SiteNavbarFallback() {
  return (
    <div
      className="h-16 border-b-0 bg-gradient-to-b from-[#ffffff]/80 via-[#ffffff]/35 to-transparent"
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
