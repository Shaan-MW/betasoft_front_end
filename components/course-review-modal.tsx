"use client";

import { FormEvent, useState } from "react";
import { Star } from "lucide-react";
import { skipCourseReview, submitCourseReview, type ReviewPrompt } from "@/lib/reviews";

export function CourseReviewModal({
  prompt,
  onClose,
}: {
  prompt: ReviewPrompt;
  onClose: () => void;
}) {
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating < 1) {
      setError("Choose a star rating.");
      return;
    }
    if (body.trim().length < 10) {
      setError("Write at least 10 characters about the course.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await submitCourseReview(prompt.slug, rating, body.trim());
      setDone(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save your review.");
    } finally {
      setBusy(false);
    }
  }

  async function onSkip() {
    setBusy(true);
    setError("");
    try {
      await skipCourseReview(prompt.slug);
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not skip the review.");
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1e3a2f]/50 p-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-review-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        {done ? (
          <>
            <h2 id="course-review-title" className="text-xl font-extrabold text-[#1e3a2f]">
              Thank you
            </h2>
            <p className="mt-2 text-sm text-[#5C6B61]">
              Your review of {prompt.chapter_name} is saved.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-xl bg-[#1e3a2f] px-4 py-3 text-sm font-bold text-white"
            >
              Close
            </button>
          </>
        ) : (
          <form onSubmit={onSubmit}>
            <h2 id="course-review-title" className="text-xl font-extrabold text-[#1e3a2f]">
              How was {prompt.chapter_name}?
            </h2>
            <p className="mt-2 text-sm text-[#5C6B61]">
              Rate the course and share a short ICT review. You can skip this for now.
            </p>

            <div className="mt-4 flex items-center gap-1" role="radiogroup" aria-label="Star rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} star${value === 1 ? "" : "s"}`}
                  onClick={() => setRating(value)}
                  className="rounded-md p-1 text-[#f0492e]"
                >
                  <Star className={`h-7 w-7 ${value <= rating ? "fill-current" : "fill-transparent opacity-40"}`} />
                </button>
              ))}
            </div>

            <label className="mt-4 block text-sm font-semibold text-[#1e3a2f]">
              Your review
              <textarea
                value={body}
                onChange={(event) => setBody(event.target.value)}
                rows={4}
                maxLength={500}
                placeholder="What helped you in this ICT course?"
                className="mt-1 w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm font-normal text-[#1e3a2f] outline-none focus:border-[#1e3a2f]"
              />
            </label>

            {error ? <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="submit"
                disabled={busy}
                className="flex-1 rounded-xl bg-[#f0492e] px-4 py-3 text-sm font-bold text-white disabled:opacity-60"
              >
                {busy ? "Saving…" : "Submit review"}
              </button>
              <button
                type="button"
                onClick={onSkip}
                disabled={busy}
                className="flex-1 rounded-xl border border-[#e5e7eb] px-4 py-3 text-sm font-bold text-[#1e3a2f] disabled:opacity-60"
              >
                Skip
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
