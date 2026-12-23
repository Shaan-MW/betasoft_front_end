"use client";

import { FormEvent, useEffect, useState } from "react";
import { Eye, EyeOff, Reply, Trash2 } from "lucide-react";
import {
  currentUser,
  deleteAdminVideoComment,
  hideVideoComment,
  listChapters,
  listVideoComments,
  unhideVideoComment,
  type AdminVideoComment,
  type AdminVideoCommentFilters,
  type Chapter,
} from "@/lib/admin-auth";
import { postVideoComment } from "@/lib/learn";

const fieldClass =
  "rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]";

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function DiscussionsManager() {
  const [rows, setRows] = useState<AdminVideoComment[] | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [status, setStatus] = useState<NonNullable<AdminVideoCommentFilters["status"]>>("all");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyBody, setReplyBody] = useState("");
  const [replyError, setReplyError] = useState("");

  const canModerate = permissions.includes("video_comments.moderate");

  useEffect(() => {
    Promise.all([currentUser(), listChapters()])
      .then(([user, nextChapters]) => {
        setPermissions(user?.permissions ?? []);
        setChapters(nextChapters);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    let active = true;
    listVideoComments({
      chapter_id: chapterId ? Number(chapterId) : undefined,
      status,
      search,
      page,
    })
      .then((result) => {
        if (!active) return;
        setRows(result.data);
        setLastPage(result.last_page);
        setTotal(result.total);
        setError("");
      })
      .catch((caught: unknown) => {
        if (!active) return;
        setRows([]);
        setError(caught instanceof Error ? caught.message : "Could not load discussions.");
      });
    return () => {
      active = false;
    };
  }, [chapterId, status, search, page]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput);
  }

  async function toggleHidden(row: AdminVideoComment) {
    setBusyId(row.id);
    try {
      if (row.is_hidden) {
        await unhideVideoComment(row.id);
      } else {
        await hideVideoComment(row.id);
      }
      setRows((current) =>
        current?.map((item) => (item.id === row.id ? { ...item, is_hidden: !row.is_hidden } : item)) ?? null
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update the comment.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(row: AdminVideoComment) {
    const message = row.parent_id
      ? "Delete this reply?"
      : "Delete this question? All of its replies will be deleted too.";
    if (!window.confirm(message)) return;
    setBusyId(row.id);
    try {
      await deleteAdminVideoComment(row.id);
      setRows(
        (current) =>
          current?.filter((item) => item.id !== row.id && (row.parent_id !== null || item.parent_id !== row.id)) ??
          null
      );
      setTotal((count) => Math.max(0, count - 1));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the comment.");
    } finally {
      setBusyId(null);
    }
  }

  async function sendReply(row: AdminVideoComment) {
    if (!row.course || !row.video.id || !replyBody.trim()) return;
    setBusyId(row.id);
    setReplyError("");
    try {
      await postVideoComment(row.course.slug, row.video.id, {
        body: replyBody.trim(),
        parent_id: row.parent_id ?? row.id,
      });
      setReplyBody("");
      setReplyingTo(null);
      setPage(1);
      const result = await listVideoComments({
        chapter_id: chapterId ? Number(chapterId) : undefined,
        status,
        search,
        page: 1,
      });
      setRows(result.data);
      setLastPage(result.last_page);
      setTotal(result.total);
    } catch (caught) {
      setReplyError(caught instanceof Error ? caught.message : "Could not post the reply.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-4 shadow-sm">
        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
          Course
          <select
            value={chapterId}
            onChange={(event) => {
              setPage(1);
              setChapterId(event.target.value);
            }}
            className={fieldClass}
          >
            <option value="">All courses</option>
            {chapters.map((chapter) => (
              <option key={chapter.id} value={chapter.id}>
                {chapter.chapter_name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
          Status
          <select
            value={status}
            onChange={(event) => {
              setPage(1);
              setStatus(event.target.value as typeof status);
            }}
            className={fieldClass}
          >
            <option value="all">All</option>
            <option value="visible">Visible</option>
            <option value="hidden">Hidden</option>
          </select>
        </label>
        <form onSubmit={onSearch} className="flex flex-1 items-end gap-2">
          <label className="flex flex-1 flex-col gap-1 text-xs font-semibold text-slate-600">
            Search
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search comment text"
              className={`${fieldClass} w-full`}
            />
          </label>
          <button
            type="submit"
            className="rounded-lg bg-[#1e3a2f] px-4 py-2 text-sm font-bold text-white hover:bg-[#16302a]"
          >
            Search
          </button>
        </form>
        <p className="w-full text-xs text-slate-500">{total} comments</p>
      </div>

      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#ffffff] shadow-sm">
        {rows === null ? (
          <p className="px-4 py-6 text-sm text-slate-500">Loading discussions…</p>
        ) : rows.length === 0 ? (
          <p className="px-4 py-6 text-sm text-slate-500">No comments found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Course / video</th>
                  <th className="px-4 py-3">Author</th>
                  <th className="px-4 py-3">Comment</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  {canModerate ? <th className="px-4 py-3 text-right">Actions</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.id} className={`align-top ${row.is_hidden ? "bg-slate-50/60" : ""}`}>
                    <td className="max-w-[14rem] px-4 py-3">
                      <p className="font-semibold text-slate-800">{row.course?.name ?? "—"}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {[row.lesson_title, row.video.title].filter(Boolean).join(" · ")}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="flex items-center gap-1.5 font-semibold text-slate-800">
                        {row.user.name}
                        {row.is_teacher ? (
                          <span className="rounded-full bg-[#f0492e]/10 px-2 py-0.5 text-[11px] font-bold text-[#f0492e]">
                            Teacher
                          </span>
                        ) : null}
                      </p>
                      <p className="text-xs text-slate-500">{row.user.email}</p>
                    </td>
                    <td className="max-w-md px-4 py-3">
                      {row.parent ? (
                        <p className="mb-1 truncate text-xs text-slate-400">
                          Reply to {row.parent.user_name ?? "a comment"}: “{row.parent.body}”
                        </p>
                      ) : null}
                      <p className="whitespace-pre-wrap break-words text-slate-700">{row.body}</p>
                      {replyingTo === row.id ? (
                        <div className="mt-3 space-y-2">
                          <textarea
                            rows={3}
                            value={replyBody}
                            maxLength={2000}
                            onChange={(event) => setReplyBody(event.target.value)}
                            placeholder="Reply as the teacher…"
                            className={`${fieldClass} w-full`}
                            autoFocus
                          />
                          {replyError ? <p className="text-xs text-red-600">{replyError}</p> : null}
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => sendReply(row)}
                              disabled={busyId === row.id || !replyBody.trim()}
                              className="rounded-lg bg-[#1e3a2f] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                            >
                              Post reply
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setReplyingTo(null);
                                setReplyBody("");
                                setReplyError("");
                              }}
                              className="px-2 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                      {formatDate(row.created_at)}
                      {row.edited_at ? <span className="block">(edited)</span> : null}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          row.is_hidden ? "bg-slate-200 text-slate-600" : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {row.is_hidden ? "Hidden" : "Visible"}
                      </span>
                    </td>
                    {canModerate ? (
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            title="Reply as teacher"
                            onClick={() => {
                              setReplyingTo(row.id);
                              setReplyBody("");
                              setReplyError("");
                            }}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#1e3a2f]"
                          >
                            <Reply className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            title={row.is_hidden ? "Unhide" : "Hide"}
                            onClick={() => toggleHidden(row)}
                            disabled={busyId === row.id}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#1e3a2f] disabled:opacity-50"
                          >
                            {row.is_hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                          </button>
                          <button
                            type="button"
                            title="Delete"
                            onClick={() => remove(row)}
                            disabled={busyId === row.id}
                            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {lastPage > 1 ? (
        <div className="flex items-center justify-end gap-2 text-sm">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page <= 1}
            className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-slate-500">
            Page {page} of {lastPage}
          </span>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(lastPage, current + 1))}
            disabled={page >= lastPage}
            className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}
