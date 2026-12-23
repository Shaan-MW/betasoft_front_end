import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CourseBuyPanel } from "@/components/course-buy-panel";
import { CourseLessonList, CoursePreviewMedia } from "@/components/course-preview";
import { getPublishedCourse, mediumLabel } from "@/lib/courses";

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

function CourseDetailFallback() {
  return (
    <main className="flex-1 bg-[#ffffff] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-[#5C6B61]">Loading course…</p>
      </div>
    </main>
  );
}

async function CourseDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getPublishedCourse(slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="flex-1 bg-[#ffffff] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f] hover:text-[#1e3a2f]"
        >
          <ArrowLeft className="h-4 w-4" />
          All courses
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#ffffff] shadow-sm">
            <CoursePreviewMedia course={course} />

            <div className="space-y-4 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wide text-[#f0492e]">
                {course.grade_name ?? "Course"}
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-4xl">
                {course.chapter_name}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-[#5C6B61] sm:text-base">
                {course.description || "This course does not have a description yet."}
              </p>

              <div className="flex flex-wrap gap-3 pt-1 text-sm font-semibold text-[#1e3a2f]">
                <span className="rounded-full bg-[#1e3a2f]/10 px-3 py-1 text-[#1e3a2f]">
                  LKR {money(course.price)}
                </span>
                {mediumLabel(course.medium) ? (
                  <span className="rounded-full bg-[#f0492e]/10 px-3 py-1 text-[#f0492e]">
                    {mediumLabel(course.medium)} medium
                  </span>
                ) : null}
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                  {course.sub_chapters_count}{" "}
                  {course.sub_chapters_count === 1 ? "lesson" : "lessons"}
                </span>
              </div>
            </div>
          </div>

          <CourseBuyPanel
            slug={course.slug}
            price={course.price}
            lessonCount={course.sub_chapters_count}
          />
        </div>

        <CourseLessonList course={course} />
      </div>
    </main>
  );
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CourseDetailFallback />}>
      <CourseDetailContent params={params} />
    </Suspense>
  );
}
