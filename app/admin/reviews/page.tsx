"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Star } from "lucide-react";
import {
  hideCourseReview,
  listAdminReviews,
  unhideCourseReview,
  type AdminCourseReview,
} from "@/lib/admin-auth";

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function AdminReviewsPage() {
  const [rows, setRows] = useState<AdminCourseReview[] | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  useEffect(() => {
    listAdminReviews()
      .then(setRows)
      .catch((caught: unknown) => {
        setRows([]);
        setError(caught instanceof Error ? caught.message : "Could not load reviews.");
      });
  }, []);

  async function toggleHidden(row: AdminCourseReview) {
    setBusyId(row.id);
    setError("");
    try {
      if (row.is_hidden) {
        await unhideCourseReview(row.id);
      } else {
        await hideCourseReview(row.id);
      }
      setRows((current) =>
        current?.map((item) => (item.id === row.id ? { ...item, is_hidden: !row.is_hidden } : item)) ?? null
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update the review.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      {error ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      {!rows ? (
        <p className="text-sm text-[#5C6B61]">Loading reviews…</p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-[#5C6B61]">No reviews yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#e5e7eb] bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#1e3a2f]/5 text-xs font-bold uppercase tracking-wide text-[#1e3a2f]">
              <tr>
                <th className="px-4 py-3">Posted by</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Review</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-[#e5e7eb] align-top">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#1e3a2f]">{row.posted_by}</p>
                    <p className="text-xs text-[#5C6B61]">
                      {row.is_seed ? "Starter review" : row.email ?? "Student"}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[#1e3a2f]">{row.course_name ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1e3a2f]">
                      <Star className="h-3.5 w-3.5 fill-[#f0492e] text-[#f0492e]" />
                      {row.rating}
                    </span>
                  </td>
                  <td className="max-w-sm px-4 py-3 text-[#1e3a2f]">{row.body}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#5C6B61]">{formatDate(row.created_at)}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      disabled={busyId === row.id}
                      onClick={() => toggleHidden(row)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#e5e7eb] px-2.5 py-1.5 text-xs font-semibold text-[#1e3a2f] disabled:opacity-60"
                    >
                      {row.is_hidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      {row.is_hidden ? "Show" : "Hide"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
