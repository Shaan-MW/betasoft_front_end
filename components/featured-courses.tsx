"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import type { PublicCourse } from "@/lib/courses";

type TabKey = "popular" | "new" | "free";

const tabs: { key: TabKey; label: string }[] = [
  { key: "popular", label: "Popular" },
  { key: "new", label: "New" },
  { key: "free", label: "Free" },
];

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

function isFree(course: PublicCourse) {
  return Number(course.price) <= 0;
}

export function FeaturedCourses({ courses }: { courses: PublicCourse[] }) {
  const [activeTab, setActiveTab] = useState<TabKey>("popular");

  const filtered = useMemo(() => {
    if (activeTab === "free") {
      return courses.filter(isFree).slice(0, 4);
    }

    if (activeTab === "new") {
      return [...courses].sort((a, b) => b.id - a.id).slice(0, 4);
    }

    return [...courses]
      .sort((a, b) => b.sub_chapters_count - a.sub_chapters_count || a.sort_order - b.sort_order)
      .slice(0, 4);
  }, [activeTab, courses]);

  return (
    <section id="chapters" className="bg-[#efe9dd] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#1e3a2f]">Courses</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">
              Explore featured courses
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-5">
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`border-b-2 pb-1 text-sm font-semibold transition ${
                    active
                      ? "border-[#1e3a2f] text-[#1e3a2f]"
                      : "border-transparent text-[#5C6B61] hover:text-[#1e3a2f]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#e4ddd0] bg-[#efe9dd] px-6 py-12 text-center text-sm text-[#5C6B61]">
            {activeTab === "free"
              ? "No free courses yet. Check back soon."
              : "No published courses yet. Check back soon."}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {filtered.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e4ddd0] bg-[#efe9dd] shadow-[0_10px_30px_rgba(20,35,25,0.05)] transition hover:-translate-y-0.5 hover:border-[#1e3a2f]/35 hover:shadow-[0_14px_34px_rgba(30,58,47,0.12)]"
              >
                <div className="relative aspect-[16/10] bg-[#efe9dd]">
                  {course.thumbnail_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={course.thumbnail_url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-[#1e3a2f]">
                      <BookOpen className="h-8 w-8" />
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#f0492e]">
                    {course.grade_name ?? "Course"}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#1e3a2f]">{course.chapter_name}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#5C6B61]">
                    {course.description || "Open this course to view its lessons and details."}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#e4ddd0] pt-4">
                    <span className="text-xs font-semibold text-[#5C6B61]">
                      {course.sub_chapters_count}{" "}
                      {course.sub_chapters_count === 1 ? "lesson" : "lessons"} ·{" "}
                      {isFree(course) ? "Free" : `LKR ${money(course.price)}`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f]">
                      View & buy
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f] transition hover:text-[#1e3a2f]"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
