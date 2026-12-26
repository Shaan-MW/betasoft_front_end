import Link from "next/link";
import { BookOpen } from "lucide-react";
import type { OrderCourse } from "@/lib/cart";
import { mediumLabel } from "@/lib/courses";

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

export function OrderCourseDetails({ courses }: { courses: OrderCourse[] }) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-extrabold text-[#1e3a2f]">
        {courses.length === 1 ? "Course" : "Courses"}
      </h2>
      {courses.map((course) => {
        const medium = mediumLabel(course.medium);
        const lessonCount = course.sub_chapters_count || course.lessons?.length || 0;

        return (
          <article
            key={course.purchase_id}
            className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm"
          >
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:p-6">
              <div className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#1e3a2f]/5 sm:w-40">
                {course.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={course.thumbnail_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  <BookOpen className="h-7 w-7 text-[#1e3a2f]" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wide text-[#f0492e]">
                  {course.grade_name ?? "Course"}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#1e3a2f]">
                  {course.chapter_name ?? "Course"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6B61]">
                  {course.description || "This course does not have a description yet."}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[#1e3a2f]/10 px-3 py-1 text-[#1e3a2f]">
                    LKR {money(course.amount || course.price || "0")}
                  </span>
                  {medium ? (
                    <span className="rounded-full bg-[#f0492e]/10 px-3 py-1 text-[#f0492e]">
                      {medium} medium
                    </span>
                  ) : null}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                    {lessonCount} {lessonCount === 1 ? "lesson" : "lessons"}
                  </span>
                </div>
                {course.slug ? (
                  <Link
                    href={`/courses/${course.slug}`}
                    className="mt-3 inline-flex text-sm font-semibold text-[#1e3a2f] underline underline-offset-2"
                  >
                    View course
                  </Link>
                ) : null}
              </div>
            </div>

            {course.lessons && course.lessons.length > 0 ? (
              <div className="border-t border-[#e5e7eb] px-5 py-4 sm:px-6">
                <p className="text-sm font-bold text-[#1e3a2f]">Lessons</p>
                <ul className="mt-3 space-y-3">
                  {course.lessons.map((lesson, index) => (
                    <li key={lesson.id} className="text-sm">
                      <p className="font-semibold text-[#1e3a2f]">
                        {index + 1}. {lesson.title}
                      </p>
                      {lesson.description ? (
                        <p className="mt-1 text-[#5C6B61]">{lesson.description}</p>
                      ) : null}
                      <p className="mt-1 text-xs font-semibold text-[#5C6B61]">
                        {lesson.videos_count} {lesson.videos_count === 1 ? "video" : "videos"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
