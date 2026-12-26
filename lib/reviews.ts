const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function xsrfToken(): string {
  const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : "";
}

async function ensureCsrfCookie(): Promise<void> {
  await fetch(`${apiUrl}/sanctum/csrf-cookie`, {
    credentials: "include",
  });
}

async function readError(response: Response, fallback: string): Promise<never> {
  let message = fallback;
  try {
    const body = (await response.json()) as { message?: string; errors?: Record<string, string[]> };
    const first = body.errors ? Object.values(body.errors)[0]?.[0] : undefined;
    message = first ?? body.message ?? fallback;
  } catch {
    // Keep the fallback when the response is not JSON.
  }
  throw new Error(message);
}

export type LearnerReview = {
  id: number;
  quote: string;
  name: string;
  place: string | null;
  rating: number;
  course_name: string | null;
  is_seed: boolean;
};

export type ReviewPrompt = {
  chapter_id: number;
  slug: string;
  chapter_name: string;
};

export const LOGIN_REVIEW_KEY = "betasoft-review-prompt";

export async function listLearnerReviews(): Promise<LearnerReview[]> {
  try {
    const response = await fetch(`${apiUrl}/api/reviews`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    return (await response.json()) as LearnerReview[];
  } catch {
    return [];
  }
}

export async function getReviewPrompt(reason: "login" | "complete", slug?: string): Promise<ReviewPrompt | null> {
  const params = new URLSearchParams({ reason });
  if (slug) params.set("slug", slug);

  const response = await fetch(`${apiUrl}/api/reviews/prompt?${params.toString()}`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    return null;
  }

  const body = (await response.json()) as { prompt: ReviewPrompt | null };
  return body.prompt;
}

export async function submitCourseReview(slug: string, rating: number, body: string): Promise<void> {
  await ensureCsrfCookie();

  const response = await fetch(`${apiUrl}/api/courses/${encodeURIComponent(slug)}/review`, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
    body: JSON.stringify({ rating, body }),
  });

  if (!response.ok) {
    await readError(response, "Could not save your review.");
  }
}

export async function skipCourseReview(slug: string): Promise<void> {
  await ensureCsrfCookie();

  const response = await fetch(`${apiUrl}/api/courses/${encodeURIComponent(slug)}/review-skip`, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
  });

  if (!response.ok) {
    await readError(response, "Could not skip the review.");
  }
}
