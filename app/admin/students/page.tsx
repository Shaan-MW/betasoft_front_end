"use client";

import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { listStudents, type StudentAccount } from "@/lib/admin-auth";

type StatusFilter = "all" | "active" | "blocked";
type ViewMode = "list" | "cards";

function joinedOn(value: string) {
  return new Intl.DateTimeFormat("en-LK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function StatusBadge({ status }: { status: StudentAccount["status"] }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${
        status === "active" ? "bg-[#1e3a2f]/10 text-[#1e3a2f]" : "bg-red-50 text-red-700"
      }`}
    >
      {status}
    </span>
  );
}

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<StudentAccount[] | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  useEffect(() => {
    listStudents()
      .then(setStudents)
      .catch((caught: unknown) => {
        setStudents([]);
        setError(caught instanceof Error ? caught.message : "Could not load students.");
      });
  }, []);

  const filtered = useMemo(() => {
    if (!students) {
      return [];
    }

    const needle = query.trim().toLowerCase();

    return students.filter((student) => {
      if (statusFilter !== "all" && student.status !== statusFilter) {
        return false;
      }

      if (!needle) {
        return true;
      }

      return (
        student.name.toLowerCase().includes(needle) ||
        student.email.toLowerCase().includes(needle) ||
        (student.phone ?? "").toLowerCase().includes(needle)
      );
    });
  }, [students, query, statusFilter]);

  return (
    <div className="w-full px-4 py-4">
      {error ? <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-[#e4ddd0] bg-[#efe9dd] p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search students</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full rounded-xl border border-[#e4ddd0] bg-[#efe9dd] py-2.5 pr-3 pl-10 text-sm text-slate-800 outline-none transition focus:border-[#1e3a2f] focus:ring-2 focus:ring-[#1e3a2f]/20"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-xl border border-[#e4ddd0] bg-[#efe9dd] p-1"
            role="group"
            aria-label="Status filter"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "active", label: "Active" },
                { id: "blocked", label: "Blocked" },
              ] as const
            ).map((item) => {
              const active = statusFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStatusFilter(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#1e3a2f] text-[#efe9dd]"
                      : "text-slate-600 hover:bg-[#e4ddd0] hover:text-[#1e3a2f]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex rounded-xl border border-[#e4ddd0] bg-[#efe9dd] p-1"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "list"
                  ? "bg-[#f0492e] text-[#efe9dd]"
                  : "text-slate-600 hover:bg-[#e4ddd0] hover:text-[#1e3a2f]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "cards"
                  ? "bg-[#f0492e] text-[#efe9dd]"
                  : "text-slate-600 hover:bg-[#e4ddd0] hover:text-[#1e3a2f]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Cards
            </button>
          </div>
        </div>
      </div>

      {students === null ? (
        <p className="text-sm text-[#5C6B61]">Loading students...</p>
      ) : students.length === 0 && !error ? (
        <div className="rounded-2xl border border-dashed border-[#e4ddd0] bg-[#efe9dd] px-6 py-12 text-center text-sm text-[#5C6B61]">
          No students yet.
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#e4ddd0] bg-[#efe9dd] px-6 py-12 text-center text-sm text-[#5C6B61]">
          No students match your search or filters.
        </div>
      ) : viewMode === "list" ? (
        <div className="overflow-x-auto rounded-2xl border border-[#e4ddd0] bg-[#efe9dd] shadow-sm">
          <table className="admin-table w-full text-left text-sm">
            <thead>
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student) => (
                <tr key={student.id} className="admin-data-row">
                  <td className="px-4 py-3 font-semibold text-slate-900">{student.name}</td>
                  <td className="px-4 py-3 text-slate-600">{student.email}</td>
                  <td className="px-4 py-3 text-slate-600">{student.phone ?? "—"}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={student.status} />
                  </td>
                  <td className="px-4 py-3 text-slate-600">{joinedOn(student.joined_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((student) => (
            <article
              key={student.id}
              className="rounded-2xl border border-[#e4ddd0] bg-[#efe9dd] p-4 shadow-sm transition hover:border-[#1e3a2f]/30"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1e3a2f] text-sm font-bold text-[#efe9dd]">
                  {initials(student.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate text-sm font-bold text-[#1e3a2f]">{student.name}</h3>
                    <StatusBadge status={student.status} />
                  </div>
                  <p className="mt-1 truncate text-sm text-slate-600">{student.email}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{student.phone ?? "No phone"}</p>
                  <p className="mt-3 text-xs font-medium text-[#5C6B61]">
                    Joined {joinedOn(student.joined_at)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {students && students.length > 0 ? (
        <p className="mt-3 text-xs text-[#5C6B61]">
          Showing {filtered.length} of {students.length} students
        </p>
      ) : null}
    </div>
  );
}
