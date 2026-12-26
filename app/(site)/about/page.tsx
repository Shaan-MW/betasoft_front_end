import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Bot, Briefcase, Code, GraduationCap, type LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Betasoft.lk",
  description:
    "BetaSoft.lk is an online ICT learning platform making computing clear, practical and accessible for learners across Sri Lanka.",
};

const offerings: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: GraduationCap,
    title: "School ICT (Grades 1–13)",
    body: "Comprehensive lessons aligned with Sri Lankan curricula, including O/L and A/L ICT in Tamil, Sinhala, and English mediums.",
  },
  {
    icon: Code,
    title: "Programming & Coding",
    body: "Practical tutorials - from Python fundamentals to deeper computer science concepts - designed to turn beginners into confident coders.",
  },
  {
    icon: Bot,
    title: "Robotics & Hands-On Tech",
    body: "Engaging workshops and project-based learning that bring electronics and automation to life.",
  },
  {
    icon: Briefcase,
    title: "University & Professional Courses",
    body: "Targeted IT training for higher education students and lifelong learners looking to stay ahead.",
  },
];

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">{children}</h2>
  );
}

export default function AboutPage() {
  return (
    <main className="flex-1 bg-[#ffffff]">
      <section className="border-b border-[#e5e7eb] bg-[#1e3a2f]/5 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-[#f0492e]">
            About BetaSoft.lk
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-5xl">
            Let&apos;s make computing simple.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Welcome to BetaSoft.lk, an online ICT learning platform built to make computer science
            and technology clear, practical, and accessible for learners across Sri Lanka. From
            Grade 1 students taking their first steps in computing to university undergraduates and
            working professionals mastering new skills, we are here to bridge the gap between
            complex theory and real-world understanding.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="space-y-4">
          <SectionTitle>Our Story</SectionTitle>
          <p className="text-base leading-relaxed text-slate-600">
            BetaSoft began in 2003 as a technology partnership delivering computer education,
            networking, and software solutions. Over two decades of hands-on experience in the tech
            industry taught us a simple truth: technology works best when people truly understand
            how it works. That practical foundation inspired the launch of BetaSoft.lk - an
            educational hub dedicated to empowering the next generation of Sri Lankan creators,
            problem-solvers, and tech professionals.
          </p>
        </section>

        <section className="space-y-4">
          <SectionTitle>Our Philosophy</SectionTitle>
          <p className="text-base leading-relaxed text-slate-600">
            We believe computing shouldn&apos;t be about memorizing notes just to pass an exam. Our
            teaching follows a first-principles approach - focusing on how computers actually think
            and operate behind the scenes rather than relying on rote learning. By breaking down
            difficult concepts into clear, structured lessons, we help students build genuine
            confidence and lasting problem-solving skills.
          </p>
        </section>

        <section className="space-y-5">
          <SectionTitle>What We Offer</SectionTitle>
          <ul className="grid gap-4 sm:grid-cols-2">
            {offerings.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_rgba(30,58,47,0.04)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0492e]/10 text-[#f0492e]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#1e3a2f]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <SectionTitle>Meet the Founder</SectionTitle>
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-[#1e3a2f]/15 bg-[#1e3a2f]/5 p-5 sm:flex-row sm:items-center sm:gap-8 sm:p-6">
            <Image
              src="/founder.jpg"
              alt="K. Chandra Balan (Chan Sir), founder of BetaSoft.lk"
              width={1024}
              height={1024}
              sizes="(min-width: 640px) 224px, 192px"
              className="h-48 w-48 shrink-0 rounded-2xl object-cover shadow-md sm:h-56 sm:w-56"
            />
            <p className="text-base leading-relaxed text-slate-700">
              BetaSoft.lk is founded and led by{" "}
              <strong className="font-bold text-[#1e3a2f]">K. Chandra Balan (Chan Sir)</strong>, an
              ICT lecturer holding an MSc in Computer Science. Combining academic expertise with
              years of real-world software, networking, and classroom experience, his goal is to
              deliver quality ICT education that reaches every student - no matter where they are in
              Sri Lanka.
            </p>
          </div>
        </section>

        <section className="rounded-3xl bg-[#1e3a2f] px-6 py-10 text-center sm:px-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-white! sm:text-3xl">Join Us</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Whether you are preparing for your next exam, writing your first line of code, or
            building a career in technology, BetaSoft.lk is here to guide your journey.
          </p>
          <p className="mt-3 text-base font-bold text-white sm:text-lg">
            Let&apos;s make computing simple - together.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/join"
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#f0492e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#d93f26] sm:w-auto"
            >
              Join Betasoft.lk
            </Link>
            <Link
              href="/courses"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Browse courses
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
