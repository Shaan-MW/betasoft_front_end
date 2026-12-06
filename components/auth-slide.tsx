"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MouseEvent, ReactNode, useState } from "react";

const SLIDE_KEY = "betasoft-auth-slide";
const EXIT_MS = 280;

type SlideDir = "left" | "right";

function readEnterDir(fallback: SlideDir): SlideDir {
  if (typeof window === "undefined") {
    return fallback;
  }
  const stored = window.sessionStorage.getItem(SLIDE_KEY);
  window.sessionStorage.removeItem(SLIDE_KEY);
  if (stored === "left" || stored === "right") {
    return stored;
  }
  return fallback;
}

export function AuthSlidePanel({
  children,
  defaultFrom = "right",
  className = "",
}: {
  children: ReactNode;
  defaultFrom?: SlideDir;
  className?: string;
}) {
  const [enterFrom] = useState<SlideDir>(() => readEnterDir(defaultFrom));

  return (
    <div
      data-auth-panel=""
      className={`w-full max-w-md ${
        enterFrom === "left" ? "auth-slide-from-left" : "auth-slide-from-right"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function AuthSlideLink({
  href,
  enterFrom,
  children,
  className = "",
}: {
  href: string;
  /** Direction the destination page should enter from */
  enterFrom: SlideDir;
  children: ReactNode;
  className?: string;
}) {
  const router = useRouter();

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    window.sessionStorage.setItem(SLIDE_KEY, enterFrom);

    const panel = document.querySelector<HTMLElement>("[data-auth-panel]");
    // Exit opposite to where the next page enters
    const exitTo: SlideDir = enterFrom === "right" ? "left" : "right";
    if (panel) {
      panel.classList.remove("auth-slide-from-left", "auth-slide-from-right");
      panel.classList.add(exitTo === "left" ? "auth-slide-exit-left" : "auth-slide-exit-right");
      window.setTimeout(() => router.push(href), EXIT_MS);
    } else {
      router.push(href);
    }
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
