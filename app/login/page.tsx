"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { AuthSlideLink, AuthSlidePanel } from "@/components/auth-slide";
import { BrandName } from "@/components/brand-name";
import { currentUser, loginCustomer } from "@/lib/admin-auth";

function safeNextPath(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }
  return value;
}

function LoginAmbient() {
  return (
    <div className="login-ambient" aria-hidden="true">
      <div className="login-orb login-orb-green" />
      <div className="login-orb login-orb-orange" />
      <div className="login-orb login-orb-soft" />
    </div>
  );
}

function CustomerLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    currentUser()
      .then((signedIn) => {
        if (!active) {
          return;
        }
        if (signedIn?.roles.includes("admin")) {
          router.replace("/admin");
          return;
        }
        if (signedIn) {
          router.replace(nextPath);
          return;
        }
        setReady(true);
      })
      .catch(() => {
        if (active) {
          setReady(true);
        }
      });

    const timeout = window.setTimeout(() => {
      if (active) {
        setReady(true);
      }
    }, 2500);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [nextPath, router]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await loginCustomer(email, password);
      router.push(nextPath);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign in failed.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) {
    return (
      <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#efe9dd] px-4 py-16">
        <LoginAmbient />
        <p className="relative text-sm text-[#5C6B61]">Checking session...</p>
      </main>
    );
  }

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#efe9dd] px-4 py-16">
      <LoginAmbient />

      <AuthSlidePanel defaultFrom="left" className="relative">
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
                Sign <span className="text-[#1e3a2f]">in</span>
              </h1>
              <BrandName className="text-sm font-bold" />
            </div>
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
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]"
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-lg bg-[#f0492e] px-4 py-2.5 text-sm font-bold text-[#efe9dd] shadow-sm transition-colors hover:bg-[#f0492e] disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-center text-sm text-slate-500">
            New here?{" "}
            <AuthSlideLink
              href={`/join?next=${encodeURIComponent(nextPath)}`}
              enterFrom="right"
              className="font-semibold text-[#1e3a2f] hover:text-[#1e3a2f]"
            >
              Join BetasoftLK
            </AuthSlideLink>
          </p>
        </form>
      </AuthSlidePanel>
    </main>
  );
}

export default function CustomerLoginPage() {
  return (
    <Suspense
      fallback={
        <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#efe9dd] px-4 py-16">
          <LoginAmbient />
          <p className="relative text-sm text-[#5C6B61]">Checking session...</p>
        </main>
      }
    >
      <CustomerLoginForm />
    </Suspense>
  );
}
