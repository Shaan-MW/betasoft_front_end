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

export type VideoProgressState = {
  watched_seconds: number;
  is_completed: boolean;
  completed_at: string | null;
  last_watched_at: string | null;
};

export type LearnVideo = {
  id: number;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  video_path: string;
  duration_seconds: number | null;
  is_free_preview: boolean;
  sort_order: number;
  progress: VideoProgressState;
};

export type LearnLesson = {
  id: number;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  sort_order: number;
  videos_count: number;
  completed_videos_count: number;
  is_completed: boolean;
  videos: LearnVideo[];
};

export type LearnCourse = {
  id: number;
  chapter_name: string;
  slug: string;
  description: string | null;
  thumbnail_url: string | null;
  grade_name: string | null;
  progress: {
    total_videos: number;
    completed_videos: number;
    percent: number;
    is_completed: boolean;
    continue_video_id: number | null;
  };
  lessons: LearnLesson[];
  review?: {
    submitted: boolean;
  };
};

export async function getLearnCourse(slug: string): Promise<LearnCourse> {
  const response = await fetch(`${apiUrl}/api/my-courses/${encodeURIComponent(slug)}/learn`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (response.status === 403) {
    throw new Error("Purchase this course to access lessons and videos.");
  }

  if (!response.ok) {
    throw new Error("Could not load course learning content.");
  }

  return (await response.json()) as LearnCourse;
}

export async function saveVideoProgress(
  slug: string,
  videoId: number,
  input: { watched_seconds: number; is_completed?: boolean }
): Promise<VideoProgressState & { video_id: number }> {
  await ensureCsrfCookie();

  const response = await fetch(
    `${apiUrl}/api/my-courses/${encodeURIComponent(slug)}/videos/${videoId}/progress`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": xsrfToken(),
      },
      body: JSON.stringify(input),
    }
  );

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(body?.message ?? "Could not save progress.");
  }

  return (await response.json()) as VideoProgressState & { video_id: number };
}

export type VideoComment = {
  id: number;
  parent_id: number | null;
  body: string;
  user: { id: number | null; name: string };
  is_teacher: boolean;
  is_mine: boolean;
  is_hidden: boolean;
  edited_at: string | null;
  created_at: string | null;
  replies?: VideoComment[];
};

export type VideoCommentPage = {
  data: VideoComment[];
  current_page: number;
  last_page: number;
  total: number;
};

function commentsUrl(slug: string, videoId: number, commentId?: number): string {
  const base = `${apiUrl}/api/my-courses/${encodeURIComponent(slug)}/videos/${videoId}/comments`;
  return commentId === undefined ? base : `${base}/${commentId}`;
}

async function commentError(response: Response, fallback: string): Promise<string> {
  if (response.status === 429) {
    return "You're posting too quickly. Please wait a minute and try again.";
  }

  const body = (await response.json().catch(() => null)) as {
    errors?: Record<string, string[]>;
    message?: string;
  } | null;
  const first = body?.errors ? Object.values(body.errors).flat()[0] : undefined;

  return first ?? body?.message ?? fallback;
}

async function sendComment(url: string, method: "POST" | "PUT" | "DELETE", input?: object): Promise<Response> {
  await ensureCsrfCookie();

  return fetch(url, {
    method,
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
    body: input ? JSON.stringify(input) : undefined,
  });
}

export async function getVideoComments(slug: string, videoId: number, page = 1): Promise<VideoCommentPage> {
  const response = await fetch(`${commentsUrl(slug, videoId)}?page=${page}`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(await commentError(response, "Could not load the discussion."));
  }

  return (await response.json()) as VideoCommentPage;
}

export async function postVideoComment(
  slug: string,
  videoId: number,
  input: { body: string; parent_id?: number }
): Promise<VideoComment> {
  const response = await sendComment(commentsUrl(slug, videoId), "POST", input);

  if (!response.ok) {
    throw new Error(await commentError(response, "Could not post your comment."));
  }

  return (await response.json()) as VideoComment;
}

export async function updateVideoComment(
  slug: string,
  videoId: number,
  commentId: number,
  body: string
): Promise<VideoComment> {
  const response = await sendComment(commentsUrl(slug, videoId, commentId), "PUT", { body });

  if (!response.ok) {
    throw new Error(await commentError(response, "Could not update your comment."));
  }

  return (await response.json()) as VideoComment;
}

export async function deleteVideoComment(slug: string, videoId: number, commentId: number): Promise<void> {
  const response = await sendComment(commentsUrl(slug, videoId, commentId), "DELETE");

  if (!response.ok) {
    throw new Error(await commentError(response, "Could not delete the comment."));
  }
}

export function youtubeVideoId(url: string): string | null {
  let id: string | null = null;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^(www|m)\./, "");

    if (host === "youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = parsed.searchParams.get("v");
      if (!id) {
        const parts = parsed.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live", "v"].includes(parts[0] ?? "") && parts[1]) {
          id = parts[1];
        }
      }
    }
  } catch {
    return null;
  }

  return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
}

export function youtubeEmbedUrl(url: string): string | null {
  const id = youtubeVideoId(url);
  return id ? `https://www.youtube.com/embed/${id}` : null;
}
