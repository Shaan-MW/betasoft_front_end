"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { OrderCourseDetails } from "@/components/order-course-details";
import { currentUser } from "@/lib/admin-auth";
import { getPurchaseOrder, type StudentOrder } from "@/lib/cart";

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

function PurchaseOrderContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const purchaseId = Number(params.id);

  const [order, setOrder] = useState<StudentOrder | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      const user = await currentUser();
      if (!active) return;
      if (!user) {
        router.replace(`/login?next=${encodeURIComponent(`/my-orders/purchase/${params.id}`)}`);
        return;
      }
      if (user.roles.includes("admin")) {
        router.replace("/admin");
        return;
      }

      try {
        const next = await getPurchaseOrder(purchaseId);
        if (active) setOrder(next);
      } catch (caught) {
        if (active) setError(caught instanceof Error ? caught.message : "Could not load this order.");
      }
    }

    if (Number.isFinite(purchaseId)) load();
    return () => {
      active = false;
    };
  }, [params.id, purchaseId, router]);

  const waiting = order?.status === "awaiting_confirmation";
  const course = order?.courses[0];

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
          <div className="mt-6 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-4 shadow-sm sm:px-6">
            <p className="text-xs font-bold uppercase tracking-wide text-[#1e3a2f]">
              {order.payment_method === "qr" ? "QR payment" : "Bank payment"}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#1e3a2f]">Order details</h1>
            <p className="mt-1 text-sm text-[#5C6B61]">
              Voucher {order.voucher_number} · LKR {money(order.amount)}
            </p>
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
          </div>
        ) : null}

        {order && !waiting && course?.slug ? (
          <Link
            href={`/courses/${course.slug}/buy`}
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#1e3a2f] px-4 py-3 text-sm font-bold text-white"
          >
            Continue payment
          </Link>
        ) : null}
      </div>
    </main>
  );
}

export default function PurchaseOrderPage() {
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
      <PurchaseOrderContent />
    </Suspense>
  );
}
