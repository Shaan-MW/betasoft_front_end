import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { CourseFilterBar } from "@/components/course-filter-bar";
import {
  getCourseFilterOptions,
  listPublishedCourses,
  mediumLabel,
  type CourseMedium,
} from "@/lib/courses";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

function single(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

async function PublishedCourseList({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = single(params.q);
  const grade = single(params.grade);
  const medium = single(params.medium);

  const [courses, options] = await Promise.all([
    listPublishedCourses(undefined, undefined, {
      q,
      grade_id: /^\d+$/.test(grade) ? Number(grade) : undefined,
      medium: ["sinhala", "tamil", "english"].includes(medium) ? (medium as CourseMedium) : undefined,
    }),
    getCourseFilterOptions(),
  ]);
  const filtered = Boolean(q || grade || medium);

  return (
    <>
      <CourseFilterBar key={`${q}|${grade}|${medium}`} options={options} initial={{ q, grade, medium }} />

      <p className="mt-6 text-sm text-[#5C6B61]">
        {courses.length} {courses.length === 1 ? "course" : "courses"}
        {filtered ? " found" : ""}
      </p>

      {courses.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-[#e5e7eb] bg-[#ffffff] px-6 py-12 text-center text-sm text-[#5C6B61]">
          {filtered ? "No courses match your search. Try a different grade or medium." : "No published courses yet."}
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#ffffff] shadow-sm transition hover:-translate-y-0.5 hover:border-[#1e3a2f]/35 hover:shadow-[0_14px_34px_rgba(30,58,47,0.12)]"
            >
              <div className="relative aspect-[16/10] bg-[#ffffff]">
                {course.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={course.thumbnail_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-[#1e3a2f]">
                    <BookOpen className="h-8 w-8" />
                  </span>
                )}
                {mediumLabel(course.medium) ? (
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-1 text-[11px] font-bold text-[#1e3a2f] shadow-sm">
                    {mediumLabel(course.medium)} medium
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-[#f0492e]">
                  {course.grade_name ?? "Course"}
                </p>
                <h2 className="mt-2 text-lg font-bold text-[#1e3a2f]">{course.chapter_name}</h2>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#5C6B61]">
                  {course.description || "Open this course to view its lessons and details."}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#e5e7eb] pt-4">
                  <span className="text-xs font-semibold text-[#5C6B61]">
                    {course.sub_chapters_count}{" "}
                    {course.sub_chapters_count === 1 ? "lesson" : "lessons"} · LKR {money(course.price)}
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
    </>
  );
}

export default function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="flex-1 bg-[#ffffff] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f] hover:text-[#1e3a2f]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mt-6 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#1e3a2f]">Courses</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-4xl">
            All published courses
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C6B61] sm:text-base">
            Find the right course by grade and medium — Sinhala, Tamil or English.
          </p>
        </div>

        <Suspense fallback={<p className="mt-10 text-sm text-[#5C6B61]">Loading courses…</p>}>
          <PublishedCourseList searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
