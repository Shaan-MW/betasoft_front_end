"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { resetPassword } from "@/lib/admin-auth";

const fieldClass =
  "mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]";

function ResetPasswordForm() {
  const router = useRouter();
  const params = useParams<{ token: string }>();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await resetPassword({
        token: params.token,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      router.push("/login");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not reset your password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative w-full max-w-md space-y-5 rounded-2xl border border-[#e4ddd0] bg-white p-6 shadow-[0_16px_40px_rgba(30,58,47,0.08)]"
    >
      <div className="space-y-3">
        <BrandLogo className="h-10" />
        <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
          Reset <span className="text-[#1e3a2f]">password</span>
        </h1>
      </div>

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <label className="block text-sm font-semibold text-slate-700">
        Email
        <input
          type="email"
          required
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClass}
        />
      </label>

      <label className="block text-sm font-semibold text-slate-700">
        New password
        <input
          type="password"
          required
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={fieldClass}
        />
      </label>

      <label className="block text-sm font-semibold text-slate-700">
        Confirm new password
        <input
          type="password"
          required
          autoComplete="new-password"
          value={passwordConfirmation}
          onChange={(event) => setPasswordConfirmation(event.target.value)}
          className={fieldClass}
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full cursor-pointer rounded-lg bg-[#f0492e] px-4 py-2.5 text-sm font-bold text-[#efe9dd] shadow-sm transition-colors hover:bg-[#f0492e] disabled:opacity-60"
      >
        {submitting ? "Saving..." : "Reset password"}
      </button>

      <p className="text-center text-sm text-slate-500">
        <Link href="/login" className="font-semibold text-[#1e3a2f] hover:text-[#1e3a2f]">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#efe9dd] px-4 py-16">
      <div className="login-ambient" aria-hidden="true">
        <div className="login-orb login-orb-green" />
        <div className="login-orb login-orb-orange" />
        <div className="login-orb login-orb-soft" />
      </div>
      <Suspense fallback={<p className="relative text-sm text-[#5C6B61]">Loading...</p>}>
        <ResetPasswordForm />
      </Suspense>
    </main>
  );
}
