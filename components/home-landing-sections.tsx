"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  MapPin,
  MessageSquare,
  Phone,
  PlayCircle,
  Send,
  Star,
  Upload,
  Users,
} from "lucide-react";
import { LocationMap } from "@/components/location-map";
import { CONTACT_ADDRESS_LINES, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";
import { listLearnerReviews, type LearnerReview } from "@/lib/reviews";

type JoinRole = "student" | "instructor";

const studentSteps = [
  {
    icon: Users,
    title: "Create your account",
    body: "Join free in under a minute with your email.",
  },
  {
    icon: BookOpen,
    title: "Pick a course",
    body: "Browse O/L, A/L, ICT and professional courses that fit your goals.",
  },
  {
    icon: CreditCard,
    title: "Pay and unlock",
    body: "Pay by bank slip or QR code, then start learning after confirmation.",
  },
  {
    icon: PlayCircle,
    title: "Learn at your pace",
    body: "Watch lessons, track progress, and revise anytime.",
  },
];

const instructorSteps = [
  {
    icon: GraduationCap,
    title: "Apply as instructor",
    body: "Tell us your subject, experience and preferred medium.",
  },
  {
    icon: Upload,
    title: "Upload your content",
    body: "Add chapters, lessons and resources with our admin tools.",
  },
  {
    icon: Users,
    title: "Reach students",
    body: "Your courses appear in the catalogue for learners island-wide.",
  },
  {
    icon: CreditCard,
    title: "Get paid",
    body: "Earn from enrolments with clear monthly payouts.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5 text-[#f0492e]" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-3.5 w-3.5 ${index < count ? "fill-current" : "fill-transparent opacity-35"}`}
        />
      ))}
    </div>
  );
}

export function HomeLandingSections() {
  const [joinRole, setJoinRole] = useState<JoinRole>("student");
  const [reviews, setReviews] = useState<LearnerReview[] | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSent, setContactSent] = useState(false);
  const [contactSending, setContactSending] = useState(false);

  const steps = joinRole === "student" ? studentSteps : instructorSteps;

  useEffect(() => {
    let active = true;
    listLearnerReviews()
      .then((rows) => {
        if (active) setReviews(rows);
      })
      .catch(() => {
        if (active) setReviews([]);
      });
    return () => {
      active = false;
    };
  }, []);

  function onContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactSending(true);
    // Front-end only for now — wire to API later
    window.setTimeout(() => {
      setContactSending(false);
      setContactSent(true);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    }, 600);
  }

  return (
    <>
      {/* How to join */}
      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">
                How to join
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#5C6B61]">
                Choose your path - the steps update for students or instructors.
              </p>
            </div>

            <div
              className="inline-flex rounded-full border border-[#e5e7eb] bg-white p-1"
              role="tablist"
              aria-label="Join as"
            >
              {(
                [
                  { id: "student", label: "Join as student" },
                  { id: "instructor", label: "Join as instructor" },
                ] as const
              ).map((item) => {
                const active = joinRole === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setJoinRole(item.id)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-[#1e3a2f] text-[#ffffff]"
                        : "text-[#5C6B61] hover:text-[#1e3a2f]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={joinRole}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 animate-[auth-slide-from-right_0.35s_ease-out]"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_rgba(30,58,47,0.04)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e3a2f]/10 text-[#1e3a2f]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold tracking-wider text-[#f0492e]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#1e3a2f]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C6B61]">{step.body}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href={joinRole === "student" ? "/join" : "/join"}
              className="inline-flex rounded-lg bg-[#f0492e] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#d63f26]"
            >
              {joinRole === "student" ? "Join as a student" : "Apply as an instructor"}
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">
              What learners say
            </h2>
            <p className="mt-2 text-sm text-[#5C6B61]">Real stories from students around Sri Lanka.</p>
          </div>

          {reviews === null ? (
            <p className="text-sm text-[#5C6B61]">Loading reviews…</p>
          ) : reviews.length === 0 ? (
            <p className="text-sm text-[#5C6B61]">Learner reviews will appear here.</p>
          ) : (
            <div className="grid gap-5 md:grid-cols-3">
              {reviews.map((review) => (
                <blockquote
                  key={review.id}
                  className="flex h-full flex-col rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-5 shadow-[0_8px_24px_rgba(30,58,47,0.04)]"
                >
                  <Stars count={review.rating} />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#1e3a2f]">
                    “{review.quote}”
                  </p>
                  <footer className="mt-5 text-sm font-bold text-[#1e3a2f]">
                    {review.name}
                    {review.place ? (
                      <span className="font-medium text-[#5C6B61]"> · {review.place}</span>
                    ) : null}
                    {review.course_name ? (
                      <span className="mt-1 block text-xs font-medium text-[#5C6B61]">
                        {review.course_name}
                      </span>
                    ) : null}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact / query */}
      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">
              Contact us
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C6B61]">
              Have a question about courses, payments or teaching with us? Send a
              message and our team will get back to you.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#1e3a2f]">
              <li className="flex items-center gap-2 font-semibold">
                <MessageSquare className="h-4 w-4 text-[#f0492e]" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#f0492e]">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Phone className="h-4 w-4 text-[#f0492e]" />
                <a href={`tel:${CONTACT_PHONE_HREF}`} className="hover:text-[#f0492e]">
                  {CONTACT_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-2 font-semibold">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f0492e]" />
                <address className="not-italic">
                  {CONTACT_ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4 text-[#1e3a2f]" />
                Usually replies within one working day
              </li>
            </ul>

            <LocationMap className="mt-6 max-w-md" />
          </div>

          <form
            onSubmit={onContactSubmit}
            className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_rgba(30,58,47,0.04)] sm:p-6"
          >
            <Image
              src="/customer-service.png"
              alt="Betasoft support"
              width={1024}
              height={1024}
              className="mx-auto mb-4 h-20 w-20"
            />

            <div className="mb-5 text-center">
              <h3 className="font-heading text-xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-2xl">
                Send your query
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5C6B61]">
                Tell us what you need help with and we&apos;ll reply by email.
              </p>
            </div>

            {contactSent ? (
              <p className="mb-4 rounded-lg bg-[#1e3a2f]/10 px-3 py-2 text-sm font-semibold text-[#1e3a2f]">
                Thanks - your query was sent. We&apos;ll reply soon.
              </p>
            ) : null}

            <label className="block text-sm font-semibold text-[#1e3a2f]">
              Name
              <input
                type="text"
                required
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
                className="mt-1 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-[#1e3a2f] focus:ring-2 focus:ring-[#1e3a2f]/20"
              />
            </label>

            <label className="mt-4 block text-sm font-semibold text-[#1e3a2f]">
              Email
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(event) => setContactEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-[#1e3a2f] focus:ring-2 focus:ring-[#1e3a2f]/20"
              />
            </label>

            <label className="mt-4 block text-sm font-semibold text-[#1e3a2f]">
              Your query
              <textarea
                required
                rows={4}
                value={contactMessage}
                onChange={(event) => setContactMessage(event.target.value)}
                className="mt-1 w-full resize-y rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-[#1e3a2f] focus:ring-2 focus:ring-[#1e3a2f]/20"
              />
            </label>

            <button
              type="submit"
              disabled={contactSending}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1e3a2f] px-4 py-2.5 text-sm font-bold text-[#ffffff] transition hover:bg-[#152a22] disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {contactSending ? "Sending..." : "Send query"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
