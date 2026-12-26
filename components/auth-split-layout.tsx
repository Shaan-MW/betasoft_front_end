"use client";

import { CONTACT_EMAIL } from "@/lib/contact";
import Link from "next/link";
import { ReactNode, useState } from "react";
import { ArrowLeft, Eye, EyeOff, type LucideIcon } from "lucide-react";

export const authInputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#F04E23] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F04E23]/25";

export const authPrimaryButtonClass =
  "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F04E23] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-all duration-200 hover:bg-[#EA580C] hover:shadow-orange-500/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75";

export function AuthField({
  id,
  label,
  icon: Icon,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
          <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        {children}
      </div>
    </div>
  );
}

export function PasswordInput({
  id,
  value,
  onChange,
  autoComplete,
  placeholder,
  minLength,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  placeholder: string;
  minLength?: number;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <input
        id={id}
        type={visible ? "text" : "password"}
        required
        minLength={minLength}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${authInputClass} pr-12`}
      />
      <button
        type="button"
        onClick={() => setVisible((shown) => !shown)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3.5 text-slate-400 transition hover:text-slate-700 focus:outline-none"
      >
        {visible ? (
          <EyeOff className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Eye className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>
    </>
  );
}

export function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

export function AuthSplitLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen w-full flex-1 overflow-x-hidden bg-white font-body text-slate-900">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-between bg-white px-6 py-6 sm:px-10 sm:py-8">
        <header>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4 text-slate-500" aria-hidden="true" />
            Back to home
          </Link>
        </header>

        <div className="mx-auto my-8 flex w-full max-w-md justify-center sm:my-10">{children}</div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-400">
          <span>© Betasoft.lk</span>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="transition hover:text-slate-600">
              Terms
            </Link>
            <Link href="/privacy" className="transition hover:text-slate-600">
              Privacy
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="transition hover:text-slate-600">
              Help Center
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
