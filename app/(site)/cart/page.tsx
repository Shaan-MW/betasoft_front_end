"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, BookOpen, Trash2 } from "lucide-react";
import { PaymentMethodModal } from "@/components/payment-method-modal";
import { currentUser } from "@/lib/admin-auth";
import { checkoutCart, getCart, removeFromCart, type Cart } from "@/lib/cart";
import type { PaymentMethod } from "@/lib/purchases";

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);
  const [error, setError] = useState("");
  const [choosing, setChoosing] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      const user = await currentUser();
      if (!active) return;
      if (!user) {
        router.replace(`/login?next=${encodeURIComponent("/cart")}`);
        return;
      }
      if (user.roles.includes("admin")) {
        router.replace("/admin");
        return;
      }

      try {
        const next = await getCart();
        if (active) setCart(next);
      } catch (caught) {
        if (active) setError(caught instanceof Error ? caught.message : "Could not load the cart.");
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [router]);

  async function onRemove(slug: string) {
    setError("");
    try {
      setCart(await removeFromCart(slug));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not remove this course.");
    }
  }

  async function onCheckout(method: PaymentMethod) {
    setBusy(true);
    setError("");
    try {
      const order = await checkoutCart(method);
      router.push(`/my-orders/${order.id}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not check out.");
      setBusy(false);
    }
  }

  return (
    <main className="flex-1 bg-[#ffffff] py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to courses
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold text-[#1e3a2f]">Cart</h1>
        <p className="mt-2 text-sm text-[#5C6B61]">
          Add the courses you want, then pay once for the whole cart.
        </p>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        {!cart ? (
          <p className="mt-8 text-sm text-[#5C6B61]">Loading cart…</p>
        ) : cart.items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#e5e7eb] px-6 py-12 text-center">
            <p className="text-sm text-[#5C6B61]">Your cart is empty.</p>
            <Link href="/courses" className="mt-4 inline-flex text-sm font-semibold text-[#1e3a2f]">
              Browse courses
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm"
              >
                <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#1e3a2f]/5">
                  {item.thumbnail_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.thumbnail_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <BookOpen className="h-6 w-6 text-[#1e3a2f]" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#f0492e]">
                    {item.grade_name ?? "Course"}
                  </p>
                  <Link href={`/courses/${item.slug}`} className="mt-1 block font-bold text-[#1e3a2f]">
                    {item.chapter_name}
                  </Link>
                  <p className="mt-1 text-sm font-semibold text-[#1e3a2f]">LKR {money(item.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.slug)}
                  className="self-start rounded-lg p-2 text-[#5C6B61] hover:bg-red-50 hover:text-red-700"
                  aria-label={`Remove ${item.chapter_name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#5C6B61]">Total</p>
                <p className="text-xl font-extrabold text-[#1e3a2f]">LKR {money(cart.amount)}</p>
              </div>
              <button
                type="button"
                onClick={() => setChoosing(true)}
                className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#f0492e] px-4 py-3 text-sm font-bold text-white"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>

      {choosing && cart ? (
        <PaymentMethodModal
          amount={money(cart.amount)}
          busy={busy}
          onChoose={onCheckout}
          onClose={() => {
            if (!busy) setChoosing(false);
          }}
        />
      ) : null}
    </main>
  );
}
