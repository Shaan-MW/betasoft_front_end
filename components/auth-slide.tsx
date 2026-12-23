"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MouseEvent, ReactNode, useLayoutEffect, useRef } from "react";

const SLIDE_KEY = "betasoft-auth-slide";
const EXIT_MS = 280;
const SLIDE_CLASSES = [
  "auth-slide-from-left",
  "auth-slide-from-right",
  "auth-slide-exit-left",
  "auth-slide-exit-right",
];

type SlideDir = "left" | "right";

function readEnterDir(fallback: SlideDir): SlideDir {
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
  const panelRef = useRef<HTMLDivElement>(null);

  // Cache Components keeps this page mounted but hidden after navigating away, so the
  // slide classes are reset every time the panel becomes visible again.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) {
      return;
    }

    const enterFrom = readEnterDir(defaultFrom);
    panel.classList.remove(...SLIDE_CLASSES);
    void panel.offsetWidth;
    panel.classList.add(enterFrom === "left" ? "auth-slide-from-left" : "auth-slide-from-right");

    return () => {
      panel.classList.remove(...SLIDE_CLASSES);
    };
  }, [defaultFrom]);

  return (
    <div ref={panelRef} data-auth-panel="" className={`w-full max-w-md ${className}`}>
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

    const panel = event.currentTarget.closest<HTMLElement>("[data-auth-panel]");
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
