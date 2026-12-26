"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { CONTACT_ADDRESS_LINES, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";
import {
  Award,
  CircleDollarSign,
  Infinity,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  SignalLow,
  type LucideIcon,
} from "lucide-react";

const whyItems: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Languages,
    title: "Your language",
    body: "Courses in Sinhala, Tamil and English.",
  },
  {
    icon: CircleDollarSign,
    title: "Local payments",
    body: "LKR prices, cards and bank slips.",
  },
  {
    icon: SignalLow,
    title: "Low-data mode",
    body: "Lighter video for slower connections.",
  },
  {
    icon: Infinity,
    title: "Lifetime access",
    body: "Learn at your own pace, any time.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp support",
    body: "Real people, quick replies.",
  },
];

const steps = [
  { title: "Sign up", body: "Free account in a minute." },
  { title: "Pick a course", body: "Preview the first lesson free." },
  { title: "Pay", body: "Card or upload a bank slip." },
  { title: "Learn and certify", body: "Finish and download your certificate." },
];

const instructors = [
  { name: "Mr. Perera", detail: "ICT · 12 years · 9,800 students · ★ 4.8", tone: "bg-[#1e3a2f]" },
  { name: "Ms. Silva", detail: "Web dev · 8 years · 4,100 students · ★ 4.7", tone: "bg-[#f0492e]" },
  { name: "Mr. Kumar", detail: "Maths · 15 years · 11,300 students · ★ 4.9", tone: "bg-[#0b3a6e]" },
];

const bundles = [
  {
    title: "O/L Maths Complete",
    meta: "12 courses",
    price: "LKR 9,900",
    old: "LKR 16,000",
  },
  {
    title: "Web Dev: Beginner to Pro",
    meta: "6 courses",
    price: "LKR 14,500",
    old: "LKR 22,000",
  },
];

const quotes = [
  {
    quote: "I scored 9 A’s after finishing the O/L bundle.",
    name: "Nimali, Kandy",
  },
  {
    quote: "The bank slip option made it easy for me to enrol.",
    name: "Ruwan, Galle",
  },
  {
    quote: "I landed my first developer job after the bootcamp.",
    name: "Arun, Jaffna",
  },
];

const faqs = [
  {
    q: "How do I pay by bank slip?",
    a: "Choose “Bank transfer” at checkout, upload your slip, and we approve it within a few hours.",
  },
  {
    q: "Is there a refund?",
    a: "Yes, within 7 days if you have watched less than 20% of the course.",
  },
  {
    q: "Can I watch offline?",
    a: "Download lessons in the app for offline viewing.",
  },
  {
    q: "Are certificates valid?",
    a: "Each certificate has a unique verification code.",
  },
];

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-[1.65rem]">
      {children}
    </h2>
  );
}

function Box({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-5 shadow-[0_8px_24px_rgba(20,35,25,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

export function LandingLower() {
  return (
    <>
      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading>Why Betasoft.lk</SectionHeading>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {whyItems.map((item) => {
              const Icon = item.icon;
              return (
                <Box key={item.title}>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e3a2f]/10 text-[#1e3a2f]">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#1e3a2f]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C6B61]">{item.body}</p>
                </Box>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading>How it works</SectionHeading>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Box key={step.title}>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1e3a2f] text-sm font-bold text-[#ffffff]">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#1e3a2f]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C6B61]">{step.body}</p>
              </Box>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading>Top instructors</SectionHeading>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {instructors.map((person) => (
              <Box key={person.name} className="flex items-start gap-4">
                <span
                  className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold text-[#ffffff] ${person.tone}`}
                >
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#1e3a2f]">{person.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C6B61]">{person.detail}</p>
                </div>
              </Box>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading>Bundles and learning paths</SectionHeading>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {bundles.map((bundle) => (
              <Box key={bundle.title}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#1e3a2f]">{bundle.title}</h3>
                    <p className="mt-1 text-sm text-[#5C6B61]">{bundle.meta}</p>
                  </div>
                  <Award className="h-5 w-5 shrink-0 text-[#f0492e]" />
                </div>
                <p className="mt-4 text-base font-extrabold text-[#1e3a2f]">
                  {bundle.price}{" "}
                  <span className="ml-1 text-sm font-medium text-[#5C6B61] line-through">
                    {bundle.old}
                  </span>
                </p>
              </Box>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading>What students say</SectionHeading>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quotes.map((item) => (
              <Box key={item.name}>
                <p className="text-sm leading-relaxed text-[#5C6B61]">“{item.quote}”</p>
                <h3 className="mt-4 text-sm font-bold text-[#1e3a2f]">{item.name}</h3>
              </Box>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#1e3a2f] px-6 py-8 text-[#ffffff] shadow-[0_16px_40px_rgba(30,58,47,0.25)] sm:flex-row sm:items-center sm:px-8">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Teach and earn on Betasoft.lk</h2>
              <p className="mt-2 text-sm text-[#ffffff]/80 sm:text-base">
                Upload your courses, set your price and get paid monthly.
              </p>
            </div>
            <Link
              href="/join"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#ffffff] px-5 py-3 text-sm font-bold text-[#1e3a2f] shadow-sm transition hover:bg-[#ffffff]"
            >
              Become an instructor
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading>Frequently asked questions</SectionHeading>
          <div className="mt-4 divide-y divide-[#e5e7eb] border-t border-[#e5e7eb]">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="cursor-pointer list-none text-sm font-bold text-[#1e3a2f] marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {faq.q}
                    <span className="text-lg font-normal text-[#5C6B61] transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5C6B61]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#1e3a2f] py-12 text-sm text-[#ffffff]/70">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <BrandLogo className="h-9" />
          <p className="mt-3">Learn every subject, in your language.</p>
        </div>
        <div>
          <p className="mb-2 font-bold text-[#ffffff]">Company</p>
          <p>
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>
          </p>
          <p>Contact</p>
        </div>
        <div>
          <p className="mb-2 font-bold text-[#ffffff]">Legal</p>
          <p>
            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>
          </p>
          <p>
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>
          </p>
        </div>
        <div>
          <p className="mb-2 font-bold text-[#ffffff]">Follow</p>
          <p>
            <a
              href="https://www.facebook.com/share/1FdLQ97Q9c/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Facebook
            </a>
          </p>
          <p>
            <a
              href="https://www.tiktok.com/@chan_sir_betasoft"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              TikTok
            </a>
          </p>
        </div>
        <div>
          <p className="mb-2 font-bold text-[#ffffff]">Join us</p>
          <p>
            <a
              href="https://whatsapp.com/channel/0029Va7eaET0bIdrk86bsd0e"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              WhatsApp community
            </a>
          </p>
          <p>Newsletter</p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#ffffff]/15 px-4 pt-6 text-sm sm:px-6 lg:px-8">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center gap-2 transition hover:text-white"
        >
          <Mail className="h-4 w-4 shrink-0 text-[#f0492e]" aria-hidden="true" />
          {CONTACT_EMAIL}
        </a>
        <a
          href={`tel:${CONTACT_PHONE_HREF}`}
          className="inline-flex items-center gap-2 transition hover:text-white"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#f0492e]" aria-hidden="true" />
          {CONTACT_PHONE}
        </a>
        <address className="inline-flex items-center gap-2 not-italic">
          <MapPin className="h-4 w-4 shrink-0 text-[#f0492e]" aria-hidden="true" />
          {CONTACT_ADDRESS_LINES.join(", ")}
        </address>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/"
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 text-sm font-bold text-[#ffffff] shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition hover:bg-[#1ebe57]"
    >
      <MessageCircle className="h-4 w-4" />
      Chat on WhatsApp
    </a>
  );
}
