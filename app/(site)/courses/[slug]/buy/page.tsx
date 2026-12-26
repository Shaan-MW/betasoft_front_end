"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { ArrowLeft, Check, CheckCircle2, Clock3, Copy, Upload } from "lucide-react";
import { PaymentMethodModal } from "@/components/payment-method-modal";
import { currentUser } from "@/lib/admin-auth";
import {
  createPaymentVoucher,
  getPurchaseStatus,
  uploadPaymentSlip,
  type PaymentMethod,
  type PaymentVoucher,
} from "@/lib/purchases";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

async function writeClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall back when the browser blocks the clipboard API.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, value.length);
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  return copied;
}

function CourseBuyContent() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const router = useRouter();

  const [voucher, setVoucher] = useState<PaymentVoucher | null>(null);
  const [needsMethod, setNeedsMethod] = useState(false);
  const [changingMethod, setChangingMethod] = useState(false);
  const [coursePrice, setCoursePrice] = useState("0.00");
  const [loading, setLoading] = useState(true);
  const [savingMethod, setSavingMethod] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [slipFile, setSlipFile] = useState<File | null>(null);
  const [copiedAccount, setCopiedAccount] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      const user = await currentUser();
      if (!active) return;

      if (!user) {
        router.replace(`/login?next=${encodeURIComponent(`/courses/${slug}/buy`)}`);
        return;
      }

      if (user.roles.includes("admin")) {
        setError("Admin accounts cannot purchase student courses. Sign in as a student.");
        setLoading(false);
        return;
      }

      try {
        const existing = await getPurchaseStatus(slug);
        if (!active) return;

        if (existing.owned) {
          setVoucher(existing.purchase);
          setLoading(false);
          return;
        }

        if (existing.purchase && existing.purchase.payment_method) {
          setVoucher(existing.purchase);
          setLoading(false);
          return;
        }

        const price = existing.purchase?.amount ?? "0.00";
        if (existing.purchase) {
          setVoucher(existing.purchase);
          setCoursePrice(existing.purchase.amount);
          setNeedsMethod(true);
          setLoading(false);
          return;
        }

        const courseResponse = await fetch(
          `${apiUrl}/api/courses/${encodeURIComponent(slug)}`,
          { headers: { Accept: "application/json" } }
        );
        if (!active) return;
        if (courseResponse.ok) {
          const course = (await courseResponse.json()) as { price?: string };
          setCoursePrice(course.price ? money(String(course.price)) : price);
        }
        setNeedsMethod(true);
        setLoading(false);
      } catch (caught) {
        if (!active) return;
        setError(caught instanceof Error ? caught.message : "Could not start payment.");
        setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [router, slug]);

  async function chooseMethod(method: PaymentMethod) {
    setError("");
    setSavingMethod(true);
    try {
      const created = await createPaymentVoucher(slug, method);
      setVoucher(created);
      setNeedsMethod(false);
      setChangingMethod(false);
      setSlipFile(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the payment method.");
    } finally {
      setSavingMethod(false);
    }
  }

  function onFileChange(file: File | null) {
    setError("");
    if (!file) {
      setSlipFile(null);
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setSlipFile(null);
      setError("Upload a JPG, PNG, WEBP image or a PDF.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setSlipFile(null);
      setError("The file must be 2 MB or smaller.");
      return;
    }
    setSlipFile(file);
  }

  async function copyAccountNumber(accountNumber: string) {
    setError("");
    const copied = await writeClipboard(accountNumber);
    if (!copied) {
      setError("Could not copy the account number. Please copy it by hand.");
      return;
    }
    setCopiedAccount(accountNumber);
    window.setTimeout(() => {
      setCopiedAccount((current) => (current === accountNumber ? "" : current));
    }, 2000);
  }

  async function onUploadSlip(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!voucher || !slipFile || uploading) return;

    setError("");
    setUploading(true);

    try {
      const updated = await uploadPaymentSlip(voucher.course.slug, slipFile);
      setVoucher(updated);
      setSlipFile(null);
      setJustSubmitted(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return (
      <main className="flex-1 bg-[#ffffff] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm text-[#5C6B61]">Loading payment…</p>
        </div>
      </main>
    );
  }

  const waiting =
    justSubmitted || voucher?.status === "awaiting_confirmation";
  const canUpload =
    voucher &&
    !waiting &&
    (voucher.status === "pending_payment" || voucher.status === "rejected");

  return (
    <main className="flex-1 bg-[#ffffff] py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href={`/courses/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f] hover:text-[#1e3a2f]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to course
        </Link>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        {needsMethod ? (
          <div className="mt-6 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-extrabold text-[#1e3a2f]">Pay for this course</h1>
            <p className="mt-2 text-sm text-[#5C6B61]">
              Choose bank payment or QR payment to continue.
            </p>
            <button
              type="button"
              onClick={() => setNeedsMethod(true)}
              className="mt-4 rounded-xl bg-[#f0492e] px-4 py-3 text-sm font-bold text-white"
            >
              Choose payment method
            </button>
          </div>
        ) : null}

        {voucher?.status === "completed" ? (
          <div className="mt-6 space-y-3">
            <p className="inline-flex items-center gap-2 rounded-xl bg-[#1e3a2f]/10 px-3 py-2 text-sm font-semibold text-[#1e3a2f]">
              <CheckCircle2 className="h-4 w-4" />
              Payment confirmed - this course is yours
            </p>
            <Link
              href="/my-courses"
              className="flex w-full items-center justify-center rounded-xl bg-[#1e3a2f] px-4 py-3 text-sm font-bold text-white"
            >
              Open My courses
            </Link>
          </div>
        ) : null}

        {voucher && voucher.status !== "completed" && voucher.payment_method ? (
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
            <div className="border-b border-[#e5e7eb] px-5 py-4 sm:px-6">
              <p className="text-xs font-bold uppercase tracking-wide text-[#1e3a2f]">
                {voucher.payment_method === "qr" ? "QR payment" : "Bank payment"}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-[#1e3a2f]">
                {voucher.course.chapter_name}
              </h1>
              <p className="mt-1 text-sm text-[#5C6B61]">
                Voucher {voucher.voucher_number} · LKR {money(voucher.amount)}
              </p>
              {canUpload ? (
                <button
                  type="button"
                  onClick={() => setChangingMethod(true)}
                  className="mt-3 text-sm font-semibold text-[#1e3a2f] underline underline-offset-2 hover:text-[#f0492e]"
                >
                  Choose a different payment method
                </button>
              ) : null}
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {voucher.payment_method === "bank" ? (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-[#1e3a2f]">
                    Transfer the amount to one of these accounts, then upload the slip.
                  </p>
                  <div className="flex flex-col gap-3">
                    {voucher.bank.accounts.map((account) => {
                      const copied = copiedAccount === account.account_number;
                      return (
                        <div
                          key={account.account_number}
                          className="rounded-xl border border-[#1e3a2f]/25 bg-[#1e3a2f]/5 p-4"
                        >
                          <dl className="space-y-2 text-sm">
                            <div>
                              <dt className="text-[#5C6B61]">Name</dt>
                              <dd className="font-semibold text-[#1e3a2f]">
                                {voucher.bank.account_name}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#5C6B61]">Bank name</dt>
                              <dd className="font-semibold text-[#1e3a2f]">{account.bank}</dd>
                            </div>
                            <div>
                              <dt className="text-[#5C6B61]">Account number</dt>
                              <dd className="mt-0.5 flex flex-wrap items-center gap-2">
                                <span className="font-mono font-bold text-[#1e3a2f]">
                                  {account.account_number}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => copyAccountNumber(account.account_number)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#1e3a2f]/20 bg-white px-2.5 py-1 text-xs font-semibold text-[#1e3a2f] hover:border-[#1e3a2f]/40"
                                >
                                  {copied ? (
                                    <Check className="h-3.5 w-3.5" />
                                  ) : (
                                    <Copy className="h-3.5 w-3.5" />
                                  )}
                                  {copied ? "Copied" : "Copy"}
                                </button>
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#5C6B61]">Amount</dt>
                              <dd className="text-lg font-extrabold text-[#1e3a2f]">
                                LKR {money(voucher.amount)}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-sm font-semibold text-red-600">
                    Use voucher number <strong>{voucher.voucher_number}</strong> as the payment
                    reference.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl border border-[#1e3a2f]/25 bg-[#1e3a2f]/5 p-4 text-center">
                  <p className="text-sm font-bold text-[#1e3a2f]">
                    Scan this QR code with your banking app and pay LKR {money(voucher.amount)}.
                  </p>
                  <Image
                    src="/payment-qr.png"
                    alt="Betasoft payment QR code"
                    width={320}
                    height={320}
                    className="mx-auto mt-4 h-56 w-56 rounded-xl bg-white p-2 sm:h-64 sm:w-64"
                    priority
                  />
                  <p className="mt-3 text-sm text-[#5C6B61]">
                    After paying, upload the receipt below.
                  </p>
                </div>
              )}

              {voucher.status === "rejected" && voucher.admin_note ? (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
                  {voucher.admin_note}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {waiting && voucher?.status !== "completed" ? (
          <div className="mt-6 rounded-2xl border border-[#1e3a2f]/20 bg-[#1e3a2f]/5 p-5 sm:p-6">
            <p className="inline-flex items-center gap-2 text-base font-extrabold text-[#1e3a2f]">
              <CheckCircle2 className="h-5 w-5" />
              Your receipt is uploaded successfully.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6B61]">
              Please wait. The admin will review it and confirm your payment.
            </p>
            <Link
              href="/my-orders"
              className="mt-3 inline-flex text-sm font-semibold text-[#1e3a2f] underline"
            >
              View in My orders
            </Link>
            {voucher?.payment_slip_url ? (
              <a
                href={
                  voucher.payment_slip_url.startsWith("http")
                    ? voucher.payment_slip_url
                    : `${apiUrl}${voucher.payment_slip_url}`
                }
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-[#1e3a2f] underline"
              >
                View uploaded receipt
              </a>
            ) : null}
          </div>
        ) : null}

        {canUpload ? (
          <form
            onSubmit={onUploadSlip}
            className="mt-6 space-y-4 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm sm:p-6"
          >
            <div>
              <h2 className="text-lg font-extrabold text-[#1e3a2f]">
                {voucher.payment_method === "qr" ? "Upload receipt" : "Upload payment slip"}
              </h2>
              <p className="mt-1 text-sm text-[#5C6B61]">
                JPG, PNG, WEBP or PDF. Maximum size 2 MB.
              </p>
            </div>

            <label className="block text-sm font-semibold text-[#1e3a2f]">
              {voucher.payment_method === "qr" ? "Payment receipt" : "Payment slip"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                required
                onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
                className="mt-2 block w-full text-sm text-[#5C6B61] file:mr-3 file:rounded-lg file:border-0 file:bg-[#1e3a2f]/10 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-[#1e3a2f]"
              />
            </label>

            <button
              type="submit"
              disabled={uploading || !slipFile}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f0492e] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#d93f26] disabled:opacity-60"
            >
              <Upload className="h-4 w-4" />
              {uploading ? "Uploading…" : "Submit receipt"}
            </button>
          </form>
        ) : null}

        {!voucher && !needsMethod && error ? (
          <Link href="/courses" className="mt-4 inline-block text-sm font-semibold text-[#1e3a2f]">
            Back to courses
          </Link>
        ) : null}
      </div>

      {needsMethod || changingMethod ? (
        <PaymentMethodModal
          amount={money(voucher?.amount ?? coursePrice)}
          busy={savingMethod}
          selected={voucher?.payment_method}
          onChoose={chooseMethod}
          onClose={() => {
            if (changingMethod) {
              setChangingMethod(false);
              return;
            }
            router.push(`/courses/${slug}`);
          }}
        />
      ) : null}

      {waiting && voucher?.status === "awaiting_confirmation" ? (
        <p className="sr-only">
          <Clock3 className="inline h-4 w-4" /> Waiting for admin confirmation
        </p>
      ) : null}
    </main>
  );
}

export default function CourseBuyPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 bg-[#ffffff] py-12">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-sm text-[#5C6B61]">Loading payment…</p>
          </div>
        </main>
      }
    >
      <CourseBuyContent />
    </Suspense>
  );
}
