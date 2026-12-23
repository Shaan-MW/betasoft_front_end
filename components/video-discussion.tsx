"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Pencil, Reply, Trash2 } from "lucide-react";
import {
  deleteVideoComment,
  getVideoComments,
  postVideoComment,
  updateVideoComment,
  type VideoComment,
} from "@/lib/learn";

const MAX_LENGTH = 2000;

function relativeTime(value: string | null): string {
  if (!value) return "";
  const seconds = Math.round((Date.now() - new Date(value).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(value).toLocaleDateString();
}

function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?"
  );
}

function Composer({
  placeholder,
  submitLabel,
  initialValue = "",
  autoFocus = false,
  onSubmit,
  onCancel,
}: {
  placeholder: string;
  submitLabel: string;
  initialValue?: string;
  autoFocus?: boolean;
  onSubmit: (body: string) => Promise<void>;
  onCancel?: () => void;
}) {
  const [value, setValue] = useState(initialValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const trimmed = value.trim();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!trimmed || busy) return;
    setBusy(true);
    setError("");
    try {
      await onSubmit(trimmed);
      setValue("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value.slice(0, MAX_LENGTH))}
        placeholder={placeholder}
        rows={3}
        autoFocus={autoFocus}
        className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1e3a2f] focus:outline-none focus:ring-2 focus:ring-[#1e3a2f]/20"
      />
      {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-slate-400">
          {value.length}/{MAX_LENGTH}
        </span>
        <div className="flex items-center gap-2">
          {onCancel ? (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
          ) : null}
          <button
            type="submit"
            disabled={!trimmed || busy}
            className="rounded-lg bg-[#1e3a2f] px-4 py-1.5 text-sm font-bold text-white transition hover:bg-[#16302a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Posting…" : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}

function CommentItem({
  comment,
  onReply,
  onEdit,
  onDelete,
}: {
  comment: VideoComment;
  onReply?: () => void;
  onEdit: (body: string) => Promise<void>;
  onDelete: () => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function remove() {
    if (!window.confirm("Delete this comment?")) return;
    setDeleting(true);
    try {
      await onDelete();
    } catch (caught) {
      window.alert(caught instanceof Error ? caught.message : "Could not delete the comment.");
      setDeleting(false);
    }
  }

  return (
    <div className={`flex gap-3 ${comment.is_hidden ? "opacity-50" : ""}`}>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
          comment.is_teacher ? "bg-[#f0492e] text-white" : "bg-[#1e3a2f]/10 text-[#1e3a2f]"
        }`}
      >
        {initials(comment.user.name)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-sm font-bold text-slate-800">{comment.user.name}</span>
          {comment.is_teacher ? (
            <span className="rounded-full bg-[#f0492e]/10 px-2 py-0.5 text-[11px] font-bold text-[#f0492e]">
              Teacher
            </span>
          ) : null}
          {comment.is_hidden ? (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500">
              Hidden
            </span>
          ) : null}
          <span className="text-xs text-slate-400">
            {relativeTime(comment.created_at)}
            {comment.edited_at ? " · (edited)" : ""}
          </span>
        </div>

        {editing ? (
          <div className="mt-2">
            <Composer
              placeholder="Edit your comment"
              submitLabel="Save"
              initialValue={comment.body}
              autoFocus
              onSubmit={async (body) => {
                await onEdit(body);
                setEditing(false);
              }}
              onCancel={() => setEditing(false)}
            />
          </div>
        ) : (
          <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700">
            {comment.body}
          </p>
        )}

        {!editing ? (
          <div className="mt-1.5 flex items-center gap-4 text-xs font-semibold text-slate-500">
            {onReply ? (
              <button type="button" onClick={onReply} className="inline-flex items-center gap-1 hover:text-[#1e3a2f]">
                <Reply className="h-3.5 w-3.5" />
                Reply
              </button>
            ) : null}
            {comment.is_mine ? (
              <>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1 hover:text-[#1e3a2f]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={remove}
                  disabled={deleting}
                  className="inline-flex items-center gap-1 hover:text-red-600 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function VideoDiscussion({ slug, videoId }: { slug: string; videoId: number }) {
  const [comments, setComments] = useState<VideoComment[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    getVideoComments(slug, videoId, 1)
      .then((result) => {
        if (!active) return;
        setComments(result.data);
        setPage(result.current_page);
        setLastPage(result.last_page);
        setTotal(result.total);
      })
      .catch((caught) => {
        if (active) setError(caught instanceof Error ? caught.message : "Could not load the discussion.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, videoId]);

  async function loadMore() {
    setLoadingMore(true);
    try {
      const result = await getVideoComments(slug, videoId, page + 1);
      setComments((current) => {
        const seen = new Set(current.map((comment) => comment.id));
        return [...current, ...result.data.filter((comment) => !seen.has(comment.id))];
      });
      setPage(result.current_page);
      setLastPage(result.last_page);
      setTotal(result.total);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load more comments.");
    } finally {
      setLoadingMore(false);
    }
  }

  async function ask(body: string) {
    const created = await postVideoComment(slug, videoId, { body });
    setComments((current) => [{ ...created, replies: [] }, ...current]);
    setTotal((count) => count + 1);
  }

  async function reply(parentId: number, body: string) {
    const created = await postVideoComment(slug, videoId, { body, parent_id: parentId });
    setComments((current) =>
      current.map((comment) =>
        comment.id === created.parent_id
          ? { ...comment, replies: [...(comment.replies ?? []), created] }
          : comment
      )
    );
    setReplyingTo(null);
  }

  async function edit(commentId: number, body: string) {
    const updated = await updateVideoComment(slug, videoId, commentId, body);
    setComments((current) =>
      current.map((comment) => {
        if (comment.id === commentId) return { ...comment, body: updated.body, edited_at: updated.edited_at };
        return {
          ...comment,
          replies: comment.replies?.map((item) =>
            item.id === commentId ? { ...item, body: updated.body, edited_at: updated.edited_at } : item
          ),
        };
      })
    );
  }

  async function remove(commentId: number) {
    await deleteVideoComment(slug, videoId, commentId);
    if (comments.some((comment) => comment.id === commentId)) {
      setTotal((count) => Math.max(0, count - 1));
    }
    setComments((current) =>
      current
        .filter((comment) => comment.id !== commentId)
        .map((comment) => ({
          ...comment,
          replies: comment.replies?.filter((item) => item.id !== commentId),
        }))
    );
  }

  return (
    <div className="border-t border-slate-100 p-5 sm:p-6">
      <h3 className="flex items-center gap-2 text-base font-extrabold text-[#1e3a2f]">
        <MessageSquare className="h-4.5 w-4.5" />
        Discussion
        {total > 0 ? <span className="text-sm font-semibold text-slate-400">({total})</span> : null}
      </h3>
      <p className="mt-1 text-xs text-slate-500">
        Ask a question about this video or help a classmate. Be kind and stay on topic.
      </p>

      <div className="mt-4">
        <Composer placeholder="Ask a question about this video…" submitLabel="Post question" onSubmit={ask} />
      </div>

      <div className="mt-6 space-y-6">
        {loading ? (
          <p className="text-sm text-slate-400">Loading discussion…</p>
        ) : error && comments.length === 0 ? (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : comments.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
            No questions yet. Be the first to ask!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id}>
              <CommentItem
                comment={comment}
                onReply={() => setReplyingTo((current) => (current === comment.id ? null : comment.id))}
                onEdit={(body) => edit(comment.id, body)}
                onDelete={() => remove(comment.id)}
              />

              {(comment.replies?.length ?? 0) > 0 || replyingTo === comment.id ? (
                <div className="ml-12 mt-4 space-y-4 border-l border-slate-100 pl-4">
                  {comment.replies?.map((item) => (
                    <CommentItem
                      key={item.id}
                      comment={item}
                      onReply={() => setReplyingTo(comment.id)}
                      onEdit={(body) => edit(item.id, body)}
                      onDelete={() => remove(item.id)}
                    />
                  ))}
                  {replyingTo === comment.id ? (
                    <Composer
                      placeholder={`Reply to ${comment.user.name}…`}
                      submitLabel="Reply"
                      autoFocus
                      onSubmit={(body) => reply(comment.id, body)}
                      onCancel={() => setReplyingTo(null)}
                    />
                  ) : null}
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>

      {page < lastPage ? (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={loadingMore}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            {loadingMore ? "Loading…" : "Load more questions"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
