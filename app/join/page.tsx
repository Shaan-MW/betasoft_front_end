"use client";

import { Lock, Mail, User } from "lucide-react";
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
import { currentUser, joinBlms } from "@/lib/admin-auth";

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
    return <CheckingSession />;
  }

  return (
    <AuthSplitLayout>
      <AuthSlidePanel defaultFrom="right">
        <BrandLogo priority className="mx-auto mb-7 h-12" />

        <div className="mb-7 text-center">
          <h1 className="text-2xl! font-bold! leading-tight! tracking-tight text-slate-900! sm:text-3xl!">
            Join Betasoft.lk
          </h1>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Create your free student account and start learning today
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          {error ? (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>
          ) : null}

          <AuthField id="name" label="Full name" icon={User}>
            <input
              id="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={authInputClass}
            />
          </AuthField>

          <AuthField id="email" label="Email address" icon={Mail}>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={authInputClass}
            />
          </AuthField>

          <AuthField id="password" label="Password" icon={Lock}>
            <PasswordInput
              id="password"
              minLength={8}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={setPassword}
            />
          </AuthField>

          <AuthField id="password_confirmation" label="Confirm password" icon={Lock}>
            <PasswordInput
              id="password_confirmation"
              minLength={8}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={passwordConfirmation}
              onChange={setPasswordConfirmation}
            />
          </AuthField>

          <button type="submit" disabled={submitting} className={authPrimaryButtonClass}>
            {submitting ? <Spinner /> : null}
            {submitting ? "Creating account..." : "Join Betasoft.lk"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <AuthSlideLink
            href={`/login?next=${encodeURIComponent(nextPath)}`}
            enterFrom="left"
            className="ml-1 font-semibold text-slate-900 transition hover:text-[#F04E23]"
          >
            Sign in
          </AuthSlideLink>
        </p>
      </AuthSlidePanel>
    </AuthSplitLayout>
  );
}

export default function JoinPage() {
  return (
    <Suspense fallback={<CheckingSession />}>
      <JoinForm />
    </Suspense>
  );
}
