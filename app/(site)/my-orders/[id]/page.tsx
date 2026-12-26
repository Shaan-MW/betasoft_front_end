"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { ArrowLeft, Check, CheckCircle2, Copy, Upload } from "lucide-react";
import { OrderCourseDetails } from "@/components/order-course-details";
import { PaymentMethodModal } from "@/components/payment-method-modal";
import { currentUser } from "@/lib/admin-auth";
import {
  getOrder,
  updateOrderMethod,
  uploadOrderSlip,
  type StudentOrder,
} from "@/lib/cart";
import type { PaymentMethod } from "@/lib/purchases";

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
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  return copied;
}

function OrderPaymentContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const orderId = Number(params.id);

  const [order, setOrder] = useState<StudentOrder | null>(null);
  const [error, setError] = useState("");
  const [changingMethod, setChangingMethod] = useState(false);
  const [savingMethod, setSavingMethod] = useState(false);
  const [slipFile, setSlipFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      const user = await currentUser();
      if (!active) return;
      if (!user) {
        router.replace(`/login?next=${encodeURIComponent(`/my-orders/${params.id}`)}`);
        return;
      }
      if (user.roles.includes("admin")) {
        router.replace("/admin");
        return;
      }

      try {
        const next = await getOrder(orderId);
        if (active) setOrder(next);
      } catch (caught) {
        if (active) setError(caught instanceof Error ? caught.message : "Could not load this order.");
      }
    }

    if (Number.isFinite(orderId)) load();
    return () => {
      active = false;
    };
  }, [orderId, params.id, router]);

  async function chooseMethod(method: PaymentMethod) {
    if (!order) return;
    setSavingMethod(true);
    setError("");
    try {
      setOrder(await updateOrderMethod(order.id, method));
      setChangingMethod(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the payment method.");
    } finally {
      setSavingMethod(false);
    }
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

  async function onUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!order || !slipFile || uploading) return;
    setUploading(true);
    setError("");
    try {
      setOrder(await uploadOrderSlip(order.id, slipFile));
      setSlipFile(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  const waiting = order?.status === "awaiting_confirmation";
  const canPay = order && (order.status === "pending_payment" || order.status === "rejected");

  return (
    <main className="flex-1 bg-[#ffffff] py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link href="/my-orders" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f]">
          <ArrowLeft className="h-4 w-4" />
          My orders
        </Link>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        {!order && !error ? <p className="mt-6 text-sm text-[#5C6B61]">Loading order…</p> : null}

        {order ? (
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
            <div className="border-b border-[#e5e7eb] px-5 py-4 sm:px-6">
              <p className="text-xs font-bold uppercase tracking-wide text-[#1e3a2f]">
                {order.payment_method === "qr" ? "QR payment" : "Bank payment"}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-[#1e3a2f]">Order details</h1>
              <p className="mt-1 text-sm text-[#5C6B61]">
                Voucher {order.voucher_number} · LKR {money(order.amount)}
              </p>
              {canPay ? (
                <button
                  type="button"
                  onClick={() => setChangingMethod(true)}
                  className="mt-3 text-sm font-semibold text-[#1e3a2f] underline underline-offset-2"
                >
                  Choose a different payment method
                </button>
              ) : null}
            </div>

            {canPay && order.payment_method && order.bank ? (
              <div className="space-y-5 p-5 sm:p-6">
                {order.payment_method === "bank" ? (
                  <div className="space-y-3">
                    <p className="text-sm font-bold text-[#1e3a2f]">
                      Transfer the amount to one of these accounts, then upload the slip.
                    </p>
                    <div className="flex flex-col gap-3">
                      {order.bank.accounts.map((account) => {
                        const copied = copiedAccount === account.account_number;
                        return (
                          <div
                            key={account.account_number}
                            className="rounded-xl border border-[#1e3a2f]/25 bg-[#1e3a2f]/5 p-4"
                          >
                            <dl className="space-y-2 text-sm">
                              <div>
                                <dt className="text-[#5C6B61]">Name</dt>
                                <dd className="font-semibold text-[#1e3a2f]">{order.bank?.account_name}</dd>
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
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#1e3a2f]/20 bg-white px-2.5 py-1 text-xs font-semibold text-[#1e3a2f]"
                                  >
                                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                                    {copied ? "Copied" : "Copy"}
                                  </button>
                                </dd>
                              </div>
                              <div>
                                <dt className="text-[#5C6B61]">Amount</dt>
                                <dd className="text-lg font-extrabold text-[#1e3a2f]">
                                  LKR {money(order.amount)}
                                </dd>
                              </div>
                            </dl>
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-sm font-semibold text-red-600">
                      Use voucher number <strong>{order.voucher_number}</strong> as the payment reference.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#1e3a2f]/25 bg-[#1e3a2f]/5 p-4 text-center">
                    <p className="text-sm font-bold text-[#1e3a2f]">
                      Scan this QR code with your banking app and pay LKR {money(order.amount)}.
                    </p>
                    <Image
                      src="/payment-qr.png"
                      alt="Betasoft payment QR code"
                      width={320}
                      height={320}
                      className="mx-auto mt-4 h-56 w-56 rounded-xl bg-white p-2"
                    />
                  </div>
                )}
              </div>
            ) : null}
          </div>
        ) : null}

        {order ? (
          <div className="mt-6">
            <OrderCourseDetails courses={order.courses} />
          </div>
        ) : null}

        {order?.admin_note ? (
          <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{order.admin_note}</p>
        ) : null}

        {waiting ? (
          <div className="mt-6 rounded-2xl border border-[#1e3a2f]/20 bg-[#1e3a2f]/5 p-5">
            <p className="inline-flex items-center gap-2 text-base font-extrabold text-[#1e3a2f]">
              <CheckCircle2 className="h-5 w-5" />
              Your receipt is uploaded successfully.
            </p>
            <p className="mt-2 text-sm text-[#5C6B61]">
              Please wait. The admin will review it and confirm your payment.
            </p>
            <Link href="/my-orders" className="mt-3 inline-flex text-sm font-semibold text-[#1e3a2f] underline">
              Back to My orders
            </Link>
          </div>
        ) : null}

        {canPay ? (
          <form onSubmit={onUpload} className="mt-6 space-y-4 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#1e3a2f]">Upload payment slip</h2>
            <p className="text-sm text-[#5C6B61]">JPG, PNG, WEBP or PDF. Maximum size 2 MB.</p>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
              required
              onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
              className="block w-full text-sm text-[#5C6B61] file:mr-3 file:rounded-lg file:border-0 file:bg-[#1e3a2f]/10 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-[#1e3a2f]"
            />
            <button
              type="submit"
              disabled={uploading || !slipFile}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f0492e] px-4 py-3 text-sm font-bold text-white disabled:opacity-60"
            >
              <Upload className="h-4 w-4" />
              {uploading ? "Uploading…" : "Submit receipt"}
            </button>
          </form>
        ) : null}

        {order?.status === "completed" ? (
          <Link
            href="/my-courses"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#1e3a2f] px-4 py-3 text-sm font-bold text-white"
          >
            Open My courses
          </Link>
        ) : null}
      </div>

      {changingMethod && order ? (
        <PaymentMethodModal
          amount={money(order.amount)}
          busy={savingMethod}
          selected={order.payment_method}
          onChoose={chooseMethod}
          onClose={() => setChangingMethod(false)}
        />
      ) : null}
    </main>
  );
}

export default function OrderPaymentPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 bg-[#ffffff] py-12">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-sm text-[#5C6B61]">Loading order…</p>
          </div>
        </main>
      }
    >
      <OrderPaymentContent />
    </Suspense>
  );
}
