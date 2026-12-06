"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { currentUser, logout, type AuthUser } from "@/lib/admin-auth";
import { listPublishedCourses, type PublicCourse } from "@/lib/courses";
import { BrandName } from "@/components/brand-name";
import { TopLoadingBar } from "@/components/top-loading-bar";

const exploreLinks = [
  { label: "A/L ICT", href: "#" },
  { label: "O/L ICT", href: "#" },
  { label: "Programming", href: "#" },
  { label: "Networking", href: "#" },
];

const languages = [
  { code: "en", label: "EN", htmlLang: "en" },
  { code: "si", label: "සිං", htmlLang: "si" },
  { code: "ta", label: "த", htmlLang: "ta" },
] as const;

type LanguageCode = (typeof languages)[number]["code"];

const LANGUAGE_STORAGE_KEY = "betasoftlk-language";

function userInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function SearchField({ className = "" }: { className?: string }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">Search</span>
      <svg
        className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M9 3.5a5.5 5.5 0 013.98 9.32l3.6 3.6a.75.75 0 11-1.06 1.06l-3.6-3.6A5.5 5.5 0 119 3.5zM5 9a4 4 0 108 0 4 4 0 00-8 0z"
          clipRule="evenodd"
        />
      </svg>
      <input
        type="search"
        placeholder="Search courses, skills, instructors..."
        className="w-full rounded-full border border-slate-200 bg-slate-100 py-2.5 pl-10 pr-4 text-sm text-slate-800 transition-all focus:border-[#1e3a2f] focus:bg-[#efe9dd] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]"
      />
    </label>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [exploreOpen, setExploreOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [publishedCourses, setPublishedCourses] = useState<PublicCourse[]>([]);
  const [solidNav, setSolidNav] = useState(!isHome);
  const [langPill, setLangPill] = useState({ left: 0, width: 0, ready: false });
  const exploreRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);
  const languageTrackRef = useRef<HTMLDivElement>(null);
  const languageBtnRefs = useRef<Record<LanguageCode, HTMLButtonElement | null>>({
    en: null,
    si: null,
    ta: null,
  });
  const coursesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isHome) {
      setSolidNav(true);
      return;
    }

    function updateNavSolid() {
      // Hero is ~100dvh; switch once the tomato stripe / next section reaches the bar
      const threshold = Math.max(window.innerHeight - 64, 120);
      setSolidNav(window.scrollY >= threshold);
    }

    updateNavSolid();
    window.addEventListener("scroll", updateNavSolid, { passive: true });
    window.addEventListener("resize", updateNavSolid);
    return () => {
      window.removeEventListener("scroll", updateNavSolid);
      window.removeEventListener("resize", updateNavSolid);
    };
  }, [isHome]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!exploreRef.current?.contains(event.target as Node)) {
        setExploreOpen(false);
      }
      if (!coursesRef.current?.contains(event.target as Node)) {
        setCoursesOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  useEffect(() => {
    return () => {
      if (coursesCloseTimer.current) {
        clearTimeout(coursesCloseTimer.current);
      }
    };
  }, []);

  function openCoursesMenu() {
    if (coursesCloseTimer.current) {
      clearTimeout(coursesCloseTimer.current);
      coursesCloseTimer.current = null;
    }
    setCoursesOpen(true);
  }

  function closeCoursesMenuSoon() {
    if (coursesCloseTimer.current) {
      clearTimeout(coursesCloseTimer.current);
    }
    coursesCloseTimer.current = setTimeout(() => setCoursesOpen(false), 120);
  }

  useEffect(() => {
    currentUser().then(setUser);
  }, [pathname]);

  useEffect(() => {
    let cancelled = false;
    listPublishedCourses()
      .then((courses) => {
        if (!cancelled) {
          setPublishedCourses(courses);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPublishedCourses([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useEffect(() => {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "en" || saved === "si" || saved === "ta") {
      setLanguage(saved);
    }
  }, []);

  useEffect(() => {
    const selected = languages.find((item) => item.code === language);
    if (!selected) {
      return;
    }
    document.documentElement.lang = selected.htmlLang;
    document.documentElement.classList.remove("lang-en", "lang-si", "lang-ta");
    document.documentElement.classList.add(`lang-${selected.code}`);
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    function measureLangPill() {
      const track = languageTrackRef.current;
      const button = languageBtnRefs.current[language];
      if (!track || !button) {
        return;
      }
      const trackRect = track.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      setLangPill({
        left: buttonRect.left - trackRect.left,
        width: buttonRect.width,
        ready: true,
      });
    }

    measureLangPill();
    window.addEventListener("resize", measureLangPill);
    return () => window.removeEventListener("resize", measureLangPill);
  }, [language]);

  async function signOut() {
    await logout();
    setUser(null);
  }

  return (
    <header
      className={`relative sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-out [&_button]:cursor-pointer ${
        solidNav
          ? "border-b border-[#e4ddd0]/80 bg-[#efe9dd] shadow-[0_4px_20px_rgba(15,23,42,0.08)]"
          : "border-b-0 bg-transparent shadow-none"
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-0 transition-opacity duration-500 ease-out ${
          solidNav
            ? "bottom-0 opacity-0"
            : "bottom-[-2rem] opacity-100 bg-gradient-to-b from-[#efe9dd]/80 via-[#efe9dd]/35 to-transparent backdrop-blur-[6px] [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_100%)]"
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 lg:gap-8">
          <div className="flex shrink-0 items-center gap-5 lg:gap-8">
            <a href="/" className="flex min-w-0 items-center gap-3">
              <Image
                src="/main_logo.png"
                alt="Betasoft logo"
                width={52}
                height={52}
                priority
                className="h-12 w-12 shrink-0 rounded-full object-cover sm:h-[3.25rem] sm:w-[3.25rem]"
              />
              <BrandName className="whitespace-nowrap text-xl font-extrabold tracking-tight sm:text-2xl" />
            </a>

            <div ref={exploreRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-expanded={exploreOpen}
                aria-controls="explore-menu"
                onClick={() => setExploreOpen((open) => !open)}
                className="flex items-center gap-1.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-[#1e3a2f]"
              >
                Explore
                <svg
                  className={`h-3.5 w-3.5 transition-transform ${exploreOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {exploreOpen ? (
                <div
                  id="explore-menu"
                  className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-slate-200 bg-[#efe9dd] py-2 shadow-lg"
                >
                  <Link
                    href="/courses"
                    className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1e3a2f]"
                    onClick={() => setExploreOpen(false)}
                  >
                    All courses
                  </Link>
                  {exploreLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1e3a2f]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            <div
              ref={coursesRef}
              className="relative hidden md:block"
              onMouseEnter={openCoursesMenu}
              onMouseLeave={closeCoursesMenuSoon}
            >
              <Link
                href="/courses"
                aria-expanded={coursesOpen}
                aria-controls="courses-menu"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-[#1e3a2f]"
              >
                Courses
                <svg
                  className={`h-3.5 w-3.5 transition-transform ${coursesOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
              {coursesOpen ? (
                <div
                  id="courses-menu"
                  className="absolute left-0 top-full z-50 mt-0 w-72 max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-[#efe9dd] py-2 shadow-lg"
                  onMouseEnter={openCoursesMenu}
                  onMouseLeave={closeCoursesMenuSoon}
                >
                  <Link
                    href="/courses"
                    className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1e3a2f]"
                    onClick={() => setCoursesOpen(false)}
                  >
                    All courses
                  </Link>
                  {publishedCourses.length === 0 ? (
                    <p className="px-4 py-2 text-sm text-slate-400">No published chapters yet.</p>
                  ) : (
                    publishedCourses.map((course) => (
                      <Link
                        key={course.id}
                        href={`/courses/${course.slug}`}
                        className="block px-4 py-2 hover:bg-slate-50"
                        onClick={() => setCoursesOpen(false)}
                      >
                        <span className="block text-sm font-medium text-slate-700 hover:text-[#1e3a2f]">
                          {course.chapter_name}
                        </span>
                        {course.grade_name ? (
                          <span className="mt-0.5 block text-xs text-slate-400">{course.grade_name}</span>
                        ) : null}
                      </Link>
                    ))
                  )}
                </div>
              ) : null}
            </div>
          </div>

          <div className="hidden min-w-0 flex-1 justify-center md:flex">
            <SearchField className="w-full max-w-2xl" />
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              ref={languageTrackRef}
              className="relative mr-1.5 hidden items-center rounded-full border border-slate-200 bg-slate-50 p-1 text-xs font-semibold text-slate-500 sm:inline-flex"
              role="group"
              aria-label="Language"
            >
              <span
                className="absolute top-1 bottom-1 rounded-full bg-[#1e3a2f] transition-[transform,width] duration-300 ease-out"
                style={{
                  width: langPill.width,
                  transform: `translateX(${langPill.left}px)`,
                  opacity: langPill.ready ? 1 : 0,
                }}
                aria-hidden="true"
              />
              {languages.map((item) => {
                const active = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    ref={(node) => {
                      languageBtnRefs.current[item.code] = node;
                    }}
                    onClick={() => setLanguage(item.code)}
                    aria-pressed={active}
                    className={`relative z-10 rounded-full px-2.5 py-1 transition-colors duration-300 ${
                      active ? "font-bold text-[#efe9dd]" : "text-slate-500 hover:text-[#1e3a2f]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            {user ? (
              <>
                {!user.roles.includes("admin") ? (
                  <Link
                    href="/my-courses"
                    className="hidden px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-[#1e3a2f] sm:inline"
                  >
                    My courses
                  </Link>
                ) : null}
                <span className="inline-flex max-w-48 items-center gap-2 px-1 sm:px-2">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e3a2f] text-[11px] font-bold text-[#efe9dd]"
                    aria-hidden="true"
                  >
                    {userInitials(user.name) || "U"}
                  </span>
                  <span className="hidden truncate text-sm font-semibold text-slate-800 sm:inline">
                    {user.name}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  className="cursor-pointer px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-[#1e3a2f]"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="cursor-pointer rounded-lg bg-[#f0492e] px-3.5 py-2 text-sm font-bold text-[#efe9dd] shadow-sm transition-colors hover:bg-[#f0492e] sm:px-4"
                >
                  Login
                </Link>
                <Link
                  href="/join"
                  className="cursor-pointer whitespace-nowrap rounded-lg bg-[#1e3a2f] px-3.5 py-2 text-sm font-bold text-[#efe9dd] shadow-sm transition-colors hover:bg-[#1e3a2f] sm:px-4"
                >
                  Join BetasoftLK
                </Link>
              </>
            )}
            <button
              type="button"
              className="ml-1 rounded-lg p-2 text-slate-700 hover:bg-slate-50 hover:text-[#1e3a2f] sm:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10zm0 5.25a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75a.75.75 0 01-.75-.75z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="pb-3 md:hidden">
          <SearchField />
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-menu" className="relative z-10 border-t border-slate-200 bg-[#efe9dd] sm:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-3">
            <Link
              href="/courses"
              className="block px-2 py-2 text-sm font-semibold text-slate-700 hover:text-[#1e3a2f]"
              onClick={() => setMobileOpen(false)}
            >
              Courses
            </Link>
            {user && !user.roles.includes("admin") ? (
              <Link
                href="/my-courses"
                className="block px-2 py-2 text-sm font-semibold text-slate-700 hover:text-[#1e3a2f]"
                onClick={() => setMobileOpen(false)}
              >
                My courses
              </Link>
            ) : null}
            <p className="px-2 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Explore
            </p>
            {exploreLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-2 py-2 text-sm font-semibold text-slate-700 hover:text-[#1e3a2f]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
      <TopLoadingBar />
    </header>
  );
}
