"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock3, ShoppingCart } from "lucide-react";
import { currentUser } from "@/lib/admin-auth";
import { addToCart, getCart } from "@/lib/cart";
import { getPurchaseStatus, type PaymentStatus } from "@/lib/purchases";

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

type Props = {
  slug: string;
  price: string;
  lessonCount: number;
};

export function CourseBuyPanel({ slug, price, lessonCount }: Props) {
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [owned, setOwned] = useState(false);
  const [status, setStatus] = useState<PaymentStatus | null>(null);
  const [inCart, setInCart] = useState(false);
  const [cartBusy, setCartBusy] = useState(false);
  const [cartError, setCartError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      const user = await currentUser();
      if (!active) return;

      if (!user || user.roles.includes("admin")) {
        setSignedIn(false);
        setOwned(false);
        setStatus(null);
        setReady(true);
        return;
      }

      setSignedIn(true);
      const [result, cart] = await Promise.all([getPurchaseStatus(slug), getCart()]);
      if (!active) return;
      setOwned(result.owned);
      setStatus(result.status);
      setInCart(cart.items.some((item) => item.slug === slug));
      setReady(true);
    }

    load();
    return () => {
      active = false;
    };
  }, [slug]);

  const buyHref = `/courses/${slug}/buy`;
  const loginHref = `/login?next=${encodeURIComponent(buyHref)}`;
  const paid = Number(price) > 0;

  async function onAddToCart() {
    setCartError("");
    setCartBusy(true);
    try {
      await addToCart(slug);
      setInCart(true);
    } catch (caught) {
      setCartError(caught instanceof Error ? caught.message : "Could not add this course to the cart.");
    } finally {
      setCartBusy(false);
    }
  }

  const pendingLabel =
    status === "awaiting_confirmation"
      ? "Slip submitted - waiting for confirmation"
      : status === "pending_payment" || status === "rejected"
        ? "Payment voucher ready"
        : null;

  return (
    <aside className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-5 shadow-sm sm:p-6">
      <p className="text-xs font-bold uppercase tracking-wide text-[#f0492e]">Get access</p>
      <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#1e3a2f]">
        LKR {money(price)}
      </p>
      <p className="mt-1 text-sm text-[#5C6B61]">
        Full course · {lessonCount} {lessonCount === 1 ? "lesson" : "lessons"}
      </p>

      <div className="mt-5">
        {!ready ? (
          <p className="text-sm text-[#5C6B61]">Checking access…</p>
        ) : owned ? (
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 rounded-xl bg-[#1e3a2f]/10 px-3 py-2 text-sm font-semibold text-[#1e3a2f]">
              <CheckCircle2 className="h-4 w-4" />
              You own this course
            </p>
            <div className="space-y-2">
              <Link
                href={`/courses/${slug}/learn`}
                className="flex w-full items-center justify-center rounded-xl bg-[#1e3a2f] px-4 py-3 text-sm font-bold text-[#ffffff] transition hover:bg-[#1e3a2f]"
              >
                Continue learning
              </Link>
              <Link
                href="/my-courses"
                className="flex w-full items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#ffffff] px-4 py-2.5 text-sm font-semibold text-[#1e3a2f] transition hover:border-[#1e3a2f]/40"
              >
                My courses
              </Link>
            </div>
          </div>
        ) : pendingLabel ? (
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-800">
              <Clock3 className="h-4 w-4" />
              {pendingLabel}
            </p>
            <Link
              href={status === "awaiting_confirmation" ? "/my-orders" : buyHref}
              className="flex w-full items-center justify-center rounded-xl bg-[#f0492e] px-4 py-3 text-sm font-bold text-[#ffffff] shadow-sm transition hover:bg-[#f0492e]"
            >
              {status === "awaiting_confirmation" ? "View in My orders" : "Open payment voucher"}
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            <Link
              href={signedIn ? buyHref : loginHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f0492e] px-4 py-3 text-sm font-bold text-[#ffffff] shadow-sm transition hover:bg-[#f0492e]"
            >
              {signedIn ? "Buy this course" : "Sign in to buy"}
            </Link>
            {paid ? (
              inCart ? (
                <Link
                  href="/cart"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e5e7eb] px-4 py-2.5 text-sm font-semibold text-[#1e3a2f]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  View cart
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={!signedIn || cartBusy}
                  onClick={() => {
                    if (!signedIn) {
                      window.location.href = `/login?next=${encodeURIComponent(`/courses/${slug}`)}`;
                      return;
                    }
                    onAddToCart();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e5e7eb] px-4 py-2.5 text-sm font-semibold text-[#1e3a2f] disabled:opacity-60"
                >
                  <ShoppingCart className="h-4 w-4" />
                  {cartBusy ? "Adding…" : "Add to cart"}
                </button>
              )
            ) : null}
            {cartError ? <p className="text-xs text-red-700">{cartError}</p> : null}
          </div>
        )}
      </div>

      {!owned ? (
        <p className="mt-3 text-xs leading-relaxed text-[#5C6B61]">
          Pay by bank transfer or QR, then upload the receipt. An admin confirms the payment.
        </p>
      ) : null}
    </aside>
  );
}
