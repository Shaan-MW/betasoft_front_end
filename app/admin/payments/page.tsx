"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Wallet } from "lucide-react";
import { listPayments, type AdminPayment } from "@/lib/admin-auth";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

function formatLkr(amount: number) {
  return new Intl.NumberFormat("en-LK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function sumAmounts(payments: AdminPayment[], status: AdminPayment["status"]) {
  const matching = payments.filter((payment) => payment.status === status);
  const total = matching.reduce((sum, payment) => {
    const amount = Number(payment.amount);
    return sum + (Number.isFinite(amount) ? amount : 0);
  }, 0);
  return { count: matching.length, total };
}

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-LK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function statusClass(status: AdminPayment["status"]) {
  switch (status) {
    case "completed":
      return "bg-[#1e3a2f]/10 text-[#1e3a2f]";
    case "awaiting_confirmation":
      return "bg-amber-50 text-amber-800";
    case "rejected":
      return "bg-red-50 text-red-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

function statusLabel(status: AdminPayment["status"]) {
  switch (status) {
    case "pending_payment":
      return "Pending payment";
    case "awaiting_confirmation":
      return "Awaiting confirmation";
    case "completed":
      return "Completed";
    case "rejected":
      return "Rejected";
    default:
      return status;
  }
}

function slipHref(url: string | null) {
  if (!url) return null;
  return url.startsWith("http") ? url : `${apiUrl}${url}`;
}

function isPdfSlip(url: string) {
  return url.toLowerCase().includes(".pdf");
}

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<AdminPayment[] | null>(null);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    listPayments()
      .then(setPayments)
      .catch((caught: unknown) => {
        setPayments([]);
        setError(caught instanceof Error ? caught.message : "Could not load payments.");
      });
  }, []);

  const received = useMemo(() => sumAmounts(payments ?? [], "completed"), [payments]);
  const toConfirm = useMemo(
    () => sumAmounts(payments ?? [], "awaiting_confirmation"),
    [payments]
  );

  return (
    <div className="w-full px-4 py-4">
      {error ? <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-[#1e3a2f] p-4 text-[#ffffff] shadow-[0_12px_28px_rgba(6,32,21,0.35)] sm:p-5">
          <div className="pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full bg-[#1e3a2f]/25 blur-2xl" />
          <div className="relative flex items-center justify-between gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#ffffff]/15 bg-[#ffffff]/5">
              <Wallet className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <span className="inline-flex items-center rounded-full border border-[#1e3a2f]/30 bg-[#1e3a2f]/20 px-2 py-0.5 text-[10px] font-semibold">
              {payments === null ? "—" : `${received.count} completed`}
            </span>
          </div>
          <p className="relative mt-3 text-[11px] font-semibold tracking-wider text-[#ffffff]/50 uppercase">
            Total received
          </p>
          <p className="relative mt-1 pb-4 text-3xl font-extrabold tracking-tight">
            {payments === null ? (
              "—"
            ) : (
              <>
                <span className="mr-1 text-base font-semibold text-[#ffffff]/60">LKR</span>
                {formatLkr(received.total)}
              </>
            )}
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-[#e5e7eb]/90 bg-[#ffffff]/95 p-4 text-slate-900 shadow-[0_10px_28px_rgba(15,23,42,0.05)] transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(30,58,47,0.1)] motion-reduce:transition-none sm:p-5">
          <Link
            href="/admin/payments/confirmations"
            className="absolute inset-0 z-0 rounded-2xl"
            aria-label="Open payment confirmations"
          />
          <div className="pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full bg-amber-400/15 blur-2xl" />
          <div className="pointer-events-none relative z-10">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                <BadgeCheck className="h-4 w-4" strokeWidth={1.85} />
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                  toConfirm.count > 0
                    ? "border-amber-200 bg-amber-50 text-amber-700"
                    : "border-emerald-200/80 bg-emerald-50 text-emerald-700"
                }`}
              >
                {payments === null
                  ? "—"
                  : toConfirm.count > 0
                    ? `${toConfirm.count} awaiting review`
                    : "Clear"}
              </span>
            </div>
            <p className="mt-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              To be confirmed
            </p>
            <p className="mt-1 pb-4 text-3xl font-extrabold tracking-tight text-slate-900">
              {payments === null ? (
                "—"
              ) : (
                <>
                  <span className="mr-1 text-base font-semibold text-slate-400">LKR</span>
                  {formatLkr(toConfirm.total)}
                </>
              )}
            </p>
          </div>
          <span className="pointer-events-none absolute right-4 bottom-3 z-10 inline-flex items-center gap-1 text-xs font-semibold text-[#1e3a2f] opacity-0 transition duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none sm:right-5">
            Review
            <ArrowRight className="h-3 w-3 transition duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>

      {payments === null ? (
        <p className="text-sm text-[#5C6B61]">Loading payments...</p>
      ) : payments.length === 0 && !error ? (
        <div className="rounded-2xl border border-dashed border-[#e5e7eb] bg-[#ffffff] px-6 py-12 text-center text-sm text-[#5C6B61]">
          No payments yet.
        </div>
      ) : payments.length > 0 ? (
        <div className="overflow-x-auto rounded-2xl border border-[#e5e7eb] bg-[#ffffff] shadow-sm">
          <table className="admin-table w-full min-w-[960px] text-left text-sm">
            <thead>
              <tr>
                <th className="px-4 py-3">Voucher</th>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Slip</th>
                <th className="px-4 py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => {
                const slip = slipHref(payment.payment_slip_url);
                const open = expandedId === payment.id;

                return (
                  <Fragment key={payment.id}>
                    <tr className="admin-data-row">
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                        {payment.voucher_number ?? "—"}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900">
                          {payment.student?.name ?? "—"}
                        </p>
                        <p className="text-xs text-slate-500">{payment.student?.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900">
                          {payment.course?.chapter_name ?? "—"}
                        </p>
                        <p className="text-xs text-[#f0492e]">{payment.course?.grade_name}</p>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        LKR {money(payment.amount)}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {payment.payment_method === "qr"
                          ? "QR"
                          : payment.payment_method === "bank"
                            ? "Bank"
                            : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${statusClass(
                            payment.status
                          )}`}
                        >
                          {statusLabel(payment.status)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {slip ? (
                          <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setExpandedId(open ? null : payment.id)}
                            className="font-semibold text-[#1e3a2f] transition hover:text-[#1e3a2f]"
                          >
                            {open ? "Hide" : "View"}
                          </button>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {formatDate(payment.created_at)}
                      </td>
                    </tr>

                    {slip ? (
                      <tr
                        className={`border-b border-[#e5e7eb] bg-[#ffffff]/80 transition-colors duration-300 ease-out motion-reduce:transition-none ${
                          open ? "border-opacity-100" : "border-transparent"
                        }`}
                      >
                        <td colSpan={8} className="p-0">
                          <div
                            className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div
                                className={`px-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
                                  open
                                    ? "translate-y-0 py-4 opacity-100"
                                    : "-translate-y-1 py-0 opacity-0"
                                }`}
                              >
                                <div className="rounded-xl border border-[#e5e7eb] bg-[#ffffff] p-4 shadow-[0_8px_24px_rgba(20,35,25,0.06)]">
                                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#5C6B61]">
                                    Payment slip · {payment.voucher_number}
                                  </p>
                                  {isPdfSlip(slip) ? (
                                    <iframe
                                      title={`Payment slip ${payment.voucher_number ?? payment.id}`}
                                      src={open ? slip : undefined}
                                      className="h-[28rem] w-full rounded-lg border border-[#e5e7eb]"
                                    />
                                  ) : (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                      src={slip}
                                      alt={`Payment slip for ${payment.voucher_number ?? "voucher"}`}
                                      className="mx-auto max-h-[28rem] w-auto max-w-full rounded-lg border border-[#e5e7eb] object-contain"
                                    />
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
