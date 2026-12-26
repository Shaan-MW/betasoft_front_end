import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Info } from "lucide-react";
import { CONTACT_ADDRESS_LINES, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";

export { CONTACT_EMAIL };

export type LegalSection = { id: string; title: string };

export function SectionHeading({
  id,
  index,
  children,
}: {
  id: string;
  index: number;
  children: string;
}) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 text-xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-2xl"
    >
      {index}. {children}
    </h2>
  );
}

export function SubHeading({ children }: { children: string }) {
  return <h3 className="mt-6 text-base font-bold text-[#1e3a2f]">{children}</h3>;
}

export function Bullets({ items }: { items: { label?: string; text: string }[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li key={item.text} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f0492e]" aria-hidden="true" />
          <span>
            {item.label ? <strong className="font-semibold text-slate-800">{item.label}: </strong> : null}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="mt-2 flex gap-3 rounded-2xl border border-[#1e3a2f]/15 bg-[#1e3a2f]/5 p-4 sm:p-5">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1e3a2f]" aria-hidden="true" />
      <div className="text-sm leading-relaxed text-[#1e3a2f] sm:text-base">{children}</div>
    </div>
  );
}

export function EmailLink() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="font-semibold text-[#1e3a2f] underline underline-offset-2 hover:text-[#f0492e]"
    >
      {CONTACT_EMAIL}
    </a>
  );
}

export function ContactTable() {
  return (
    <dl className="mt-4 divide-y divide-[#e5e7eb] overflow-hidden rounded-2xl border border-[#e5e7eb]">
      <div className="grid grid-cols-3 gap-4 px-4 py-3 sm:px-5">
        <dt className="font-semibold text-slate-800">Entity</dt>
        <dd className="col-span-2">Betasoft.lk</dd>
      </div>
      <div className="grid grid-cols-3 gap-4 px-4 py-3 sm:px-5">
        <dt className="font-semibold text-slate-800">Support email</dt>
        <dd className="col-span-2">
          <EmailLink />
        </dd>
      </div>
      <div className="grid grid-cols-3 gap-4 px-4 py-3 sm:px-5">
        <dt className="font-semibold text-slate-800">Phone</dt>
        <dd className="col-span-2">
          <a
            href={`tel:${CONTACT_PHONE_HREF}`}
            className="font-semibold text-[#1e3a2f] underline underline-offset-2 hover:text-[#f0492e]"
          >
            {CONTACT_PHONE}
          </a>
        </dd>
      </div>
      <div className="grid grid-cols-3 gap-4 px-4 py-3 sm:px-5">
        <dt className="font-semibold text-slate-800">Address</dt>
        <dd className="col-span-2">
          <address className="not-italic">
            {CONTACT_ADDRESS_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </dd>
      </div>
    </dl>
  );
}

export function LegalShell({
  title,
  updated,
  sections,
  intro,
  children,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="flex-1 bg-[#ffffff] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <header className="mt-6 border-b border-[#e5e7eb] pb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#f0492e]">Legal</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-4xl">
            {title}
          </h1>
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-sm text-slate-500">
            <div className="flex gap-1.5">
              <dt className="font-semibold text-slate-700">Last updated:</dt>
              <dd>{updated}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="font-semibold text-slate-700">Effective date:</dt>
              <dd>{updated}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="font-semibold text-slate-700">Domain:</dt>
              <dd>betasoft.lk</dd>
            </div>
          </dl>
        </header>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">{intro}</div>

        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-2xl border border-[#e5e7eb] bg-slate-50/70 p-5 sm:p-6"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-[#1e3a2f]">Table of Contents</p>
          <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-slate-600 transition hover:text-[#f0492e]">
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-12 text-sm leading-relaxed text-slate-600 sm:text-base">
          {children}
        </div>
      </div>
    </main>
  );
}
