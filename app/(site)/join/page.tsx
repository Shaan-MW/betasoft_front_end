"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { AuthSlideLink, AuthSlidePanel } from "@/components/auth-slide";
import { BrandName } from "@/components/brand-name";
import { currentUser, joinBlms } from "@/lib/admin-auth";

const fieldClass =
  "mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]";

function safeNextPath(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }
  return value;
}

function JoinForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    currentUser().then((signedIn) => {
      if (signedIn?.roles.includes("admin")) {
        router.replace("/admin");
        return;
      }
      if (signedIn) {
        router.replace(nextPath);
        return;
      }
      setReady(true);
    });
  }, [nextPath, router]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== passwordConfirmation) {
      setError("Password confirmation does not match.");
      return;
    }

    setSubmitting(true);

    try {
      await joinBlms({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      router.push(nextPath);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not create your account.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) {
    return (
      <main className="flex flex-1 items-center justify-center bg-[#efe9dd] px-4 py-16">
        <p className="text-sm text-[#5C6B61]">Checking session...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 items-center justify-center overflow-hidden bg-[#efe9dd] px-4 py-16">
      <AuthSlidePanel defaultFrom="right">
        <form
          onSubmit={onSubmit}
          className="w-full space-y-5 rounded-2xl border border-[#e4ddd0] bg-white p-6 shadow-[0_16px_40px_rgba(30,58,47,0.08)]"
        >
        <div className="flex items-center gap-2.5">
          <Image
            src="/main_logo.png"
            alt="Betasoft logo"
            width={52}
            height={52}
            className="h-12 w-12 object-contain"
          />
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
              Join <BrandName className="text-xl" />
            </h1>
            <p className="text-xs text-slate-500">Create your student account</p>
          </div>
        </div>

        {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

        <label className="block text-sm font-semibold text-slate-700">
          Name
          <input
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Email
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Password
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={fieldClass}
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Confirm password
          <input
            type="password"
            required
            minLength={8}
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
          {submitting ? "Creating account..." : "Join BetasoftLK"}
        </button>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{" "}
          <AuthSlideLink
            href={`/login?next=${encodeURIComponent(nextPath)}`}
            enterFrom="left"
            className="font-semibold text-[#1e3a2f] hover:text-[#1e3a2f]"
          >
            Login
          </AuthSlideLink>
        </p>
        </form>
      </AuthSlidePanel>
    </main>
  );
}

export default function JoinPage() {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 items-center justify-center bg-[#efe9dd] px-4 py-16">
          <p className="text-sm text-[#5C6B61]">Checking session...</p>
        </main>
      }
    >
      <JoinForm />
    </Suspense>
  );
}
