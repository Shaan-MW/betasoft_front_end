"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState, useTransition } from "react";
import { Search, X } from "lucide-react";
import { MEDIUM_LABELS, type CourseFilterOptions, type CourseMedium } from "@/lib/courses";

const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]/20";

type Values = { q: string; grade: string; medium: string };

export function CourseFilterBar({
  options,
  initial,
}: {
  options: CourseFilterOptions;
  initial: Values;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(initial);
  const [isPending, startTransition] = useTransition();
  const hasFilters = Boolean(initial.q || initial.grade || initial.medium);

  function apply(next: Values) {
    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (next.grade) params.set("grade", next.grade);
    if (next.medium) params.set("medium", next.medium);
    const query = params.toString();
    startTransition(() => {
      router.push(query ? `/courses?${query}` : "/courses", { scroll: false });
    });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    apply(values);
  }

  function update(field: keyof Values, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (field !== "q") apply(next);
  }

  function clear() {
    const next = { q: "", grade: "", medium: "" };
    setValues(next);
    apply(next);
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      aria-busy={isPending}
      className="mt-8 grid gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
    >
      <label className="relative block sm:col-span-2 lg:col-span-1">
        <span className="sr-only">Search courses</span>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={values.q}
          onChange={(event) => setValues({ ...values, q: event.target.value })}
          placeholder="Search courses…"
          className={`${selectClass} pl-10`}
        />
      </label>

      <label className="block">
        <span className="sr-only">Grade</span>
        <select value={values.grade} onChange={(event) => update("grade", event.target.value)} className={selectClass}>
          <option value="">All grades</option>
          {options.grades.map((grade) => (
            <option key={grade.id} value={grade.id}>
              {grade.title}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="sr-only">Medium</span>
        <select value={values.medium} onChange={(event) => update("medium", event.target.value)} className={selectClass}>
          <option value="">All mediums</option>
          {options.mediums.map((medium) => (
            <option key={medium} value={medium}>
              {MEDIUM_LABELS[medium as CourseMedium] ?? medium} medium
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-2 sm:col-span-2 lg:col-span-1">
        <button
          type="submit"
          className="flex-1 rounded-xl bg-[#1e3a2f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#16302a] lg:flex-none"
        >
          Search
        </button>
        {hasFilters ? (
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
            Clear
          </button>
        ) : null}
      </div>
    </form>
  );
}
