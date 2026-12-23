import Link from "next/link";
import {
  BookMarked,
  Check,
  CreditCard,
  PlayCircle,
  Star,
  Users,
} from "lucide-react";
import { listPublishedCourses, type PublicCourse } from "@/lib/courses";

const steps = [
  {
    n: "01",
    title: "Choose your course",
    body: "Browse O/L and A/L subjects and pick the chapter path that fits your exam year.",
    icon: BookMarked,
  },
  {
    n: "02",
    title: "Sign up and pay",
    body: "Create a free account, then pay by card or upload a bank slip in LKR.",
    icon: CreditCard,
  },
  {
    n: "03",
    title: "Learn and engage",
    body: "Watch lessons, practise papers, and pick up exactly where you left off.",
    icon: PlayCircle,
  },
];

const benefits = [
  "Courses for every major Sri Lankan school subject",
  "Lessons in Sinhala, Tamil, and English",
  "Local payments with cards and bank slips",
  "Certificates with unique verification codes",
];

const articles = [
  {
    tag: "Study tips",
    title: "How to plan your A/L revision week by week",
    excerpt: "A simple timetable that keeps Maths, Science, and languages in balance.",
  },
  {
    tag: "Exams",
    title: "Past-paper practice that actually sticks",
    excerpt: "Turn paper drills into weekly habits without burning out.",
  },
  {
    tag: "Parents",
    title: "Supporting O/L learners at home",
    excerpt: "Small routines that help students stay consistent online.",
  },
];

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(0) : "0";
}

function CourseCard({ course }: { course: PublicCourse }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#ffffff] shadow-[0_10px_30px_rgba(20,35,25,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(20,35,25,0.1)]"
    >
      <div className="relative aspect-[16/10] bg-[#ffffff]">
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
        <span className="absolute bottom-3 right-3 rounded-md bg-[#f0492e] px-2.5 py-1 text-xs font-bold text-[#ffffff]">
          LKR {money(course.price)}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-[#1e3a2f]">
          {course.grade_name ?? "Course"}
        </p>
        <h3 className="text-base font-bold text-[#1e3a2f]">{course.chapter_name}</h3>
        <div className="flex items-center gap-1 text-[#f0492e]">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <p className="text-sm text-[#5C6B61]">
          {course.sub_chapters_count} lessons · Lifetime access
        </p>
      </div>
    </Link>
  );
}

export async function LandingHome() {
  const courses = await listPublishedCourses(6);

  return (
    <>
      <section className="bg-[#ffffff] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="whitespace-nowrap bg-gradient-to-r from-[#f0492e] to-[#1e3a2f] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl md:text-4xl">
              Your online learning journey made easy.
            </h2>
            <p className="mt-3 text-base text-[#5C6B61]">
              Three clear steps from browsing a subject to finishing your first lesson.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.n} className="text-center md:text-left">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a2f]/12 text-[#1e3a2f] md:mx-0">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#f0492e]">
                    {step.n}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-[#1e3a2f]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C6B61]">{step.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#1e3a2f]">Popular courses</h2>
              <p className="mt-2 text-sm text-[#5C6B61]">
                Fresh chapters from the Betasoft.lk catalogue.
              </p>
            </div>
            <Link
              href="/courses"
              className="text-sm font-bold text-[#1e3a2f] hover:text-[#1e3a2f]"
            >
              View all courses →
            </Link>
          </div>

          {courses.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[#e5e7eb] bg-[#ffffff] px-6 py-12 text-center text-sm text-[#5C6B61]">
              No published courses yet.
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#ffffff] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: "Ms. Silva", role: "Science", tone: "bg-[#1e3a2f]" },
              { name: "Mr. Perera", role: "ICT", tone: "bg-[#f0492e]" },
              { name: "Ms. Fernando", role: "English", tone: "bg-[#1e3a2f]" },
              { name: "Mr. Kumar", role: "Maths", tone: "bg-[#1e3a2f]" },
            ].map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-[#e5e7eb] bg-[#F7FAF8] p-5 shadow-sm"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-[#ffffff] ${person.tone}`}
                >
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <p className="mt-4 font-bold text-[#1e3a2f]">{person.name}</p>
                <p className="text-sm text-[#5C6B61]">{person.role} instructor</p>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-4xl">
              Offering premier online learning opportunities
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C6B61]">
              Betasoft.lk brings classroom-quality teaching to every district — with teachers who
              know the local syllabus and students who need flexible hours.
            </p>
            <ul className="mt-6 space-y-3">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#1e3a2f]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1e3a2f] text-[#ffffff]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#1e3a2f] py-16 text-[#ffffff] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Trusted by students across Sri Lanka
            </h2>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { value: "95%", label: "Pass focus" },
                { value: "10k+", label: "Learners" },
                { value: "4.8", label: "Avg rating" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-3xl font-extrabold text-[#ffffff]">{item.value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#ffffff]/55">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#ffffff] p-6 text-[#1e3a2f] shadow-xl sm:p-8">
            <div className="flex items-center gap-1 text-[#f0492e]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-lg font-semibold leading-relaxed">
              “I scored 9 A’s after finishing the O/L bundle. The lessons were clear and the bank
              slip option made payment easy for my parents.”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1e3a2f] text-sm font-bold text-[#ffffff]">
                N
              </span>
              <div>
                <p className="font-bold">Nimali</p>
                <p className="text-sm text-[#5C6B61]">Kandy · O/L student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1e3a2f]">Latest articles</h2>
            <span className="hidden text-sm font-semibold text-[#5C6B61] sm:inline">
              Study guides for students and parents
            </span>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.title}
                className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-5 shadow-sm"
              >
                <div className="flex h-36 items-center justify-center rounded-xl bg-[#ffffff] text-[#1e3a2f]">
                  <Users className="h-10 w-10" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-[#f0492e]">
                  {article.tag}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#1e3a2f]">{article.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6B61]">{article.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#F4F8F5] px-6 py-10 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">
              Admission is open for the next exam batch.
            </h2>
            <p className="mt-2 text-sm text-[#5C6B61]">
              Join Betasoft.lk today and start with the subjects that matter for your year.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/join"
              className="inline-flex items-center justify-center rounded-full bg-[#f0492e] px-6 py-3 text-sm font-bold text-[#ffffff] transition hover:bg-[#f0492e]"
            >
              Get started
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-full bg-[#1e3a2f] px-6 py-3 text-sm font-bold text-[#ffffff] transition hover:bg-[#1e3a2f]"
            >
              Browse courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
