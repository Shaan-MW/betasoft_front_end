"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3 } from "lucide-react";
import { currentUser } from "@/lib/admin-auth";
import { listMyOrders, type StudentOrder } from "@/lib/cart";

function money(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
}

function statusLabel(status: StudentOrder["status"]) {
  if (status === "awaiting_confirmation") return "Paid - waiting for confirmation";
  if (status === "rejected") return "Payment rejected";
  return "Payment not finished";
}

export default function MyOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<StudentOrder[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      const user = await currentUser();
      if (!active) return;
      if (!user) {
        router.replace(`/login?next=${encodeURIComponent("/my-orders")}`);
        return;
      }
      if (user.roles.includes("admin")) {
        router.replace("/admin");
        return;
      }

      try {
        const rows = await listMyOrders();
        if (active) setOrders(rows);
      } catch (caught) {
        if (active) {
          setOrders([]);
          setError(caught instanceof Error ? caught.message : "Could not load your orders.");
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <main className="flex-1 bg-[#ffffff] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link href="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a2f]">
          <ArrowLeft className="h-4 w-4" />
          Back to courses
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold text-[#1e3a2f]">My orders</h1>
        <p className="mt-2 text-sm text-[#5C6B61]">
          Courses you have paid for stay here until an admin confirms the payment.
        </p>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        {!orders ? (
          <p className="mt-8 text-sm text-[#5C6B61]">Loading orders…</p>
        ) : orders.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#e5e7eb] px-6 py-12 text-center">
            <p className="text-sm text-[#5C6B61]">You have no orders waiting for confirmation.</p>
            <Link href="/courses" className="mt-4 inline-flex text-sm font-semibold text-[#1e3a2f]">
              Browse courses
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {orders.map((order) => (
              <article
                key={`${order.kind}-${order.id}`}
                className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#1e3a2f]">
                      {order.voucher_number ?? "Order"}
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#1e3a2f]">
                      LKR {money(order.amount)}
                    </p>
                  </div>
                  <p className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                    <Clock3 className="h-3.5 w-3.5" />
                    {statusLabel(order.status)}
                  </p>
                </div>

                <ul className="mt-4 space-y-3">
                  {order.courses.map((course) => (
                    <li key={course.purchase_id} className="text-sm text-[#1e3a2f]">
                      <p>
                        <span className="font-semibold">{course.chapter_name}</span>
                        {course.grade_name ? (
                          <span className="text-[#5C6B61]"> · {course.grade_name}</span>
                        ) : null}
                      </p>
                      {course.description ? (
                        <p className="mt-1 text-[#5C6B61]">{course.description}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>

                {order.admin_note ? (
                  <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
                    {order.admin_note}
                  </p>
                ) : null}

                <Link
                  href={order.continue_path}
                  className="mt-4 inline-flex rounded-xl bg-[#1e3a2f] px-4 py-2.5 text-sm font-bold text-white"
                >
                  {order.status === "awaiting_confirmation" ? "View order" : "Continue payment"}
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
