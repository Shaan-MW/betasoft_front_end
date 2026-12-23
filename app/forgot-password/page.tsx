"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { requestPasswordReset } from "@/lib/admin-auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("");
    setSubmitting(true);

    try {
      setStatus(await requestPasswordReset(email));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not send the reset link.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#efe9dd] px-4 py-16">
      <div className="login-ambient" aria-hidden="true">
        <div className="login-orb login-orb-green" />
        <div className="login-orb login-orb-orange" />
        <div className="login-orb login-orb-soft" />
      </div>

      <form
        onSubmit={onSubmit}
        className="relative w-full max-w-md space-y-5 rounded-2xl border border-[#e4ddd0] bg-white p-6 shadow-[0_16px_40px_rgba(30,58,47,0.08)]"
      >
        <div className="space-y-3">
          <BrandLogo className="h-10" />
          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            Forgot <span className="text-[#1e3a2f]">password</span>
          </h1>
        </div>

        <p className="text-sm text-slate-500">
          Enter your account email and we will send you a link to reset your password.
        </p>

        {error ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        ) : null}
        {status ? (
          <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{status}</p>
        ) : null}

        <label className="block text-sm font-semibold text-slate-700">
          Email
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]"
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full cursor-pointer rounded-lg bg-[#f0492e] px-4 py-2.5 text-sm font-bold text-[#efe9dd] shadow-sm transition-colors hover:bg-[#f0492e] disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send reset link"}
        </button>

        <p className="text-center text-sm text-slate-500">
          <Link href="/login" className="font-semibold text-[#1e3a2f] hover:text-[#1e3a2f]">
            Back to sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
