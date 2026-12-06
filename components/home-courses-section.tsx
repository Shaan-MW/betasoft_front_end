"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowRight, BookMarked } from "lucide-react";
import {
  listPublishedCourses,
  type CourseSort,
  type PublicCourse,
} from "@/lib/courses";

const filters: { id: CourseSort; label: string }[] = [
  { id: "latest", label: "Latest" },
  { id: "popular", label: "Popular" },
  { id: "new", label: "New" },
];

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(0) : "0";
}

function CourseTile({ course }: { course: PublicCourse }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e4ddd0] bg-[#efe9dd] shadow-[0_10px_30px_rgba(20,35,25,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(20,35,25,0.1)]"
    >
      <div className="relative aspect-[16/10] bg-[#efe9dd]">
        {course.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.thumbnail_url}
            alt=""
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#1e3a2f]">
            <BookMarked className="h-10 w-10" />
          </div>
        )}
        <span className="absolute bottom-3 right-3 rounded-md bg-[#f0492e] px-2.5 py-1 text-xs font-bold text-[#efe9dd]">
          LKR {money(course.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col space-y-1.5 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-[#1e3a2f]">
          {course.grade_name ?? "Course"}
        </p>
        <h3 className="text-base font-bold leading-snug text-[#1e3a2f]">{course.chapter_name}</h3>
        <p className="mt-auto pt-2 text-sm text-[#5C6B61]">
          {course.sub_chapters_count} lessons · Lifetime access
        </p>
      </div>
    </Link>
  );
}

function SeeAllTile() {
  return (
    <Link
      href="/courses"
      className="group flex h-full min-h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#1e3a2f]/40 bg-gradient-to-br from-[#efe9dd] to-[#efe9dd] px-6 text-center transition hover:-translate-y-0.5 hover:border-[#1e3a2f] hover:shadow-[0_16px_36px_rgba(30,58,47,0.12)]"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1e3a2f] text-[#efe9dd] transition group-hover:scale-105">
        <ArrowRight className="h-5 w-5" />
      </span>
      <span className="text-lg font-extrabold text-[#1e3a2f]">See all courses</span>
      <span className="text-sm text-[#5C6B61]">Browse the full catalogue</span>
    </Link>
  );
}

type HomeCoursesSectionProps = {
  initialCourses?: PublicCourse[];
  initialSort?: CourseSort;
};

export function HomeCoursesSection({
  initialCourses = [],
  initialSort = "latest",
}: HomeCoursesSectionProps) {
  const [sort, setSort] = useState<CourseSort>(initialSort);
  const [courses, setCourses] = useState<PublicCourse[]>(initialCourses);
  const [isPending, startTransition] = useTransition();
  const [filterPill, setFilterPill] = useState({ left: 0, width: 0, ready: false });
  const [gridVisible, setGridVisible] = useState(true);
  const skipFirstFetch = useRef(initialCourses.length > 0 && initialSort === "latest");
  const filterTrackRef = useRef<HTMLDivElement>(null);
  const filterBtnRefs = useRef<Record<CourseSort, HTMLButtonElement | null>>({
    latest: null,
    popular: null,
    new: null,
  });

  useEffect(() => {
    function measureFilterPill() {
      const track = filterTrackRef.current;
      const button = filterBtnRefs.current[sort];
      if (!track || !button) {
        return;
      }
      const trackRect = track.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      setFilterPill({
        left: buttonRect.left - trackRect.left,
        width: buttonRect.width,
        ready: true,
      });
    }

    measureFilterPill();
    window.addEventListener("resize", measureFilterPill);
    return () => window.removeEventListener("resize", measureFilterPill);
  }, [sort]);

  useEffect(() => {
    if (skipFirstFetch.current && sort === initialSort) {
      skipFirstFetch.current = false;
      return;
    }
    skipFirstFetch.current = false;

    let cancelled = false;
    setGridVisible(false);

    const revealTimer = window.setTimeout(() => {
      startTransition(() => {
        listPublishedCourses(7, sort).then((next) => {
          if (cancelled) {
            return;
          }
          setCourses(next);
          requestAnimationFrame(() => setGridVisible(true));
        });
      });
    }, 160);

    return () => {
      cancelled = true;
      window.clearTimeout(revealTimer);
    };
  }, [sort, initialSort]);

  const firstRow = courses.slice(0, 4);
  const secondRow = courses.slice(4, 7);

  return (
    <section className="bg-[#efe9dd] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">
            Featured courses
          </h2>
          <div
            ref={filterTrackRef}
            className="relative flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Course filters"
          >
            <span
              className="pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-[#f0492e] transition-[transform,width] duration-300 ease-out"
              style={{
                width: filterPill.width,
                transform: `translateX(${filterPill.left}px)`,
                opacity: filterPill.ready ? 1 : 0,
              }}
              aria-hidden="true"
            />
            {filters.map((item) => {
              const active = sort === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  ref={(node) => {
                    filterBtnRefs.current[item.id] = node;
                  }}
                  onClick={() => setSort(item.id)}
                  className={`relative z-10 whitespace-nowrap px-3 py-1.5 text-sm font-semibold transition-colors duration-300 ${
                    active ? "text-[#1e3a2f]" : "text-slate-600 hover:text-[#1e3a2f]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`transition-all duration-300 ease-out ${
            gridVisible && !isPending ? "translate-y-0 opacity-100" : "translate-y-1 opacity-40"
          }`}
        >
          {courses.length === 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-dashed border-[#e4ddd0] bg-[#efe9dd] px-6 py-12 text-center text-sm text-[#5C6B61] sm:col-span-2 lg:col-span-3">
                No published courses yet.
              </div>
              <SeeAllTile />
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {firstRow.map((course) => (
                  <CourseTile key={course.id} course={course} />
                ))}
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {secondRow.map((course) => (
                  <CourseTile key={course.id} course={course} />
                ))}
                <SeeAllTile />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
