"use client";

import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { AuthSlideLink, AuthSlidePanel } from "@/components/auth-slide";
import {
  AuthField,
  AuthSplitLayout,
  PasswordInput,
  Spinner,
  authInputClass,
  authPrimaryButtonClass,
} from "@/components/auth-split-layout";
import { BrandLogo } from "@/components/brand-logo";
import { currentUser, loginCustomer } from "@/lib/admin-auth";

function safeNextPath(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }
  return value;
}

function CheckingSession() {
  return (
    <AuthSplitLayout>
      <p className="text-sm text-slate-500">Checking session...</p>
    </AuthSplitLayout>
  );
}

function CustomerLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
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
      await loginCustomer(email, password, remember);
      router.push(nextPath);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign in failed.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) {
    return <CheckingSession />;
  }

  return (
    <AuthSplitLayout>
      <AuthSlidePanel defaultFrom="left">
        <BrandLogo priority className="mx-auto mb-7 h-12" />

        <div className="mb-7 text-center">
          <h1 className="text-2xl! font-bold! leading-tight! tracking-tight text-slate-900! sm:text-3xl!">
            Welcome back to Betasoft.lk
          </h1>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Sign in to continue your ICT &amp; computing courses
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          {error ? (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>
          ) : null}

          <AuthField id="email" label="Email address" icon={Mail}>
            <input
              id="email"
              type="email"
              required
              autoComplete="username"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={authInputClass}
            />
          </AuthField>

          <AuthField id="password" label="Password" icon={Lock}>
            <PasswordInput
              id="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={setPassword}
            />
          </AuthField>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <label className="inline-flex cursor-pointer select-none items-center gap-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#F04E23]"
              />
              <span className="text-sm text-slate-600">Remember me</span>
            </label>
            <Link
              href="/forgot-password"
              className="text-sm font-semibold text-slate-700 transition hover:text-[#F04E23]"
            >
              Forgot password?
            </Link>
          </div>

          <button type="submit" disabled={submitting} className={authPrimaryButtonClass}>
            {submitting ? <Spinner /> : null}
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          New here?{" "}
          <AuthSlideLink
            href={`/join?next=${encodeURIComponent(nextPath)}`}
            enterFrom="right"
            className="ml-1 font-semibold text-slate-900 transition hover:text-[#F04E23]"
          >
            Join Betasoft.lk
          </AuthSlideLink>
        </p>
      </AuthSlidePanel>
    </AuthSplitLayout>
  );
}

export default function CustomerLoginPage() {
  return (
    <Suspense fallback={<CheckingSession />}>
      <CustomerLoginForm />
    </Suspense>
  );
}
