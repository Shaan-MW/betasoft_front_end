const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type CourseMedium = "sinhala" | "tamil" | "english";

export const MEDIUM_LABELS: Record<CourseMedium, string> = {
  sinhala: "Sinhala",
  tamil: "Tamil",
  english: "English",
};

export function mediumLabel(medium: string | null | undefined): string | null {
  return medium && medium in MEDIUM_LABELS ? MEDIUM_LABELS[medium as CourseMedium] : null;
}

export type PublicCourse = {
  id: number;
  chapter_name: string;
  slug: string;
  description: string | null;
  thumbnail_url: string | null;
  grade_id: number;
  grade_name: string | null;
  medium: CourseMedium | null;
  price: string;
  sub_chapters_count: number;
  sort_order: number;
};

export type PublicLessonVideo = {
  id: number;
  title: string;
  duration_seconds: number | null;
  is_free_preview: boolean;
  thumbnail_url: string | null;
  video_path: string | null;
};

export type PublicCourseDetail = PublicCourse & {
  video_url: string;
  sub_chapters: {
    id: number;
    title: string;
    description: string | null;
    thumbnail_url: string | null;
    sort_order: number;
    videos?: PublicLessonVideo[];
  }[];
};

export type CourseSort = "latest" | "popular" | "new";

export type CourseFilters = {
  q?: string;
  grade_id?: number;
  medium?: CourseMedium;
};

export type CourseFilterOptions = {
  grades: { id: number; title: string }[];
  mediums: CourseMedium[];
};

export async function listPublishedCourses(
  limit?: number,
  sort?: CourseSort,
  filters: CourseFilters = {},
): Promise<PublicCourse[]> {
  const params = new URLSearchParams();
  if (limit) {
    params.set("limit", String(limit));
  }
  if (sort) {
    params.set("sort", sort);
  }
  if (filters.q?.trim()) {
    params.set("q", filters.q.trim());
  }
  if (filters.grade_id) {
    params.set("grade_id", String(filters.grade_id));
  }
  if (filters.medium) {
    params.set("medium", filters.medium);
  }
  const query = params.toString() ? `?${params.toString()}` : "";

  try {
    const response = await fetch(`${apiUrl}/api/courses${query}`, {
      next: { revalidate: 30 },
    });

    if (!response.ok) {
      return [];
    }

    return (await response.json()) as PublicCourse[];
  } catch {
    return [];
  }
}

export async function getCourseFilterOptions(): Promise<CourseFilterOptions> {
  try {
    const response = await fetch(`${apiUrl}/api/courses/filters`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return { grades: [], mediums: ["sinhala", "tamil", "english"] };
    }

    return (await response.json()) as CourseFilterOptions;
  } catch {
    return { grades: [], mediums: ["sinhala", "tamil", "english"] };
  }
}

export async function getPublishedCourse(slug: string): Promise<PublicCourseDetail | null> {
  try {
    const response = await fetch(`${apiUrl}/api/courses/${encodeURIComponent(slug)}`, {
      next: { revalidate: 30 },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as PublicCourseDetail;
  } catch {
    return null;
  }
}
