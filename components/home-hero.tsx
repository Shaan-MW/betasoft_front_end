"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const heroImages = ["/hero-classroom.jpg", "/hero-classroom-2.jpg"] as const;
const ROTATE_MS = 6000;

export function HomeHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      return;
    }

    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % heroImages.length);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <section className="relative -mt-16 flex min-h-dvh flex-col overflow-hidden bg-[#1e3a2f] pt-16" aria-label="Hero">
        {/* Layer 0 — photos */}
        {heroImages.map((src, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 z-0 h-full w-full object-cover object-[center_30%] brightness-115 contrast-[1.04] saturate-110 transition-opacity duration-1000 ease-in-out sm:object-center ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Layer 1 — light base overlays on the photo */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-black/20" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/35 via-black/10 to-transparent"
          aria-hidden="true"
        />

        {/* Layer 2 — green fade sits above the image, behind the content */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[38%] bg-gradient-to-t from-[#1e3a2f] via-[#1e3a2f]/65 to-transparent"
          aria-hidden="true"
        />

        {/* Layer 3 — hero content */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-10 pt-24 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#f0492e] uppercase sm:text-xs">
              Bilingual Study Platform · සිංහල | தமிழ் | EN
            </p>
            <h1
              className="mt-5 max-w-4xl font-heading font-extrabold tracking-tight"
              style={{
                color: "#efe9dd",
                fontSize: "clamp(2.75rem, 6.5vw, 5.5rem)",
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
              }}
            >
              Let&apos;s make computing simple.
            </h1>
            <p className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-white/95 sm:text-base">
              Structured lessons, past-paper practice and live support for Sri Lankan
              students — built for every learner.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/courses"
                className="inline-flex items-center rounded-lg bg-[#f0492e] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#d63f26]"
              >
                Explore Courses →
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center rounded-lg border border-white/80 bg-transparent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Watch Free Lesson
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="h-10 w-full bg-[#f0492e]" aria-hidden="true" />
    </>
  );
}
