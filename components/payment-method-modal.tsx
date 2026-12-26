"use client";

import { useEffect } from "react";
import { Building2, QrCode, X } from "lucide-react";
import type { PaymentMethod } from "@/lib/purchases";

export function PaymentMethodModal({
  amount,
  busy,
  selected,
  onChoose,
  onClose,
}: {
  amount: string;
  busy: boolean;
  selected?: PaymentMethod | null;
  onChoose: (method: PaymentMethod) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1e3a2f]/50 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-method-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="payment-method-title" className="text-xl font-extrabold text-[#1e3a2f]">
              Choose how to pay
            </h2>
            <p className="mt-1 text-sm text-[#5C6B61]">Amount: LKR {amount}</p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-lg p-1 text-[#5C6B61] hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => onChoose("bank")}
            className={`flex items-start gap-3 rounded-xl border p-4 text-left transition hover:border-[#1e3a2f]/40 disabled:opacity-60 ${
              selected === "bank" ? "border-[#1e3a2f] bg-[#1e3a2f]/5" : "border-[#e5e7eb]"
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1e3a2f]/10 text-[#1e3a2f]">
              <Building2 className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-bold text-[#1e3a2f]">
                Bank payment{selected === "bank" ? " (current)" : ""}
              </span>
              <span className="mt-0.5 block text-sm text-[#5C6B61]">
                Transfer to the bank account, then upload the slip.
              </span>
            </span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => onChoose("qr")}
            className={`flex items-start gap-3 rounded-xl border p-4 text-left transition hover:border-[#1e3a2f]/40 disabled:opacity-60 ${
              selected === "qr" ? "border-[#1e3a2f] bg-[#1e3a2f]/5" : "border-[#e5e7eb]"
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f0492e]/10 text-[#f0492e]">
              <QrCode className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-bold text-[#1e3a2f]">
                QR payment{selected === "qr" ? " (current)" : ""}
              </span>
              <span className="mt-0.5 block text-sm text-[#5C6B61]">
                Scan the QR code, then upload the receipt.
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
