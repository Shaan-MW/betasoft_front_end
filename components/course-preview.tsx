"use client";

import { useEffect, useState } from "react";
import { BookOpen, Lock, PlayCircle, X } from "lucide-react";
import { YouTubePlayer } from "@/components/youtube-player";
import { youtubeVideoId } from "@/lib/learn";
import type { PublicCourseDetail, PublicLessonVideo } from "@/lib/courses";

function formatDuration(seconds: number | null) {
  if (!seconds || seconds <= 0) return null;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function isPlayable(url: string | null | undefined): url is string {
  if (!url) return false;
  return youtubeVideoId(url) !== null || /^https?:\/\/.+/i.test(url);
}

function PreviewPlayer({
  url,
  title,
  poster,
  autoplay = false,
}: {
  url: string;
  title: string;
  poster?: string | null;
  autoplay?: boolean;
}) {
  const youtubeId = youtubeVideoId(url);

  if (youtubeId) {
    return <YouTubePlayer videoId={youtubeId} title={title} poster={poster} autoplay={autoplay} />;
  }

  return (
    <video
      className="h-full w-full bg-black"
      controls
      playsInline
      autoPlay={autoplay}
      poster={poster ?? undefined}
      src={url}
    />
  );
}

export function CoursePreviewMedia({ course }: { course: PublicCourseDetail }) {
  const [playing, setPlaying] = useState(false);
  const canPreview = isPlayable(course.video_url);

  if (playing && canPreview) {
    return (
      <div className="aspect-video bg-black">
        <PreviewPlayer url={course.video_url} title={course.chapter_name} poster={course.thumbnail_url} autoplay />
      </div>
    );
  }

  return (
    <div className="relative aspect-[21/9] bg-[#ffffff]">
      {course.thumbnail_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={course.thumbnail_url} alt="" className="h-full w-full object-cover" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-[#1e3a2f]">
          <BookOpen className="h-12 w-12" />
        </span>
      )}
      {canPreview ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/35"
          aria-label="Watch course preview"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-3 text-sm font-bold text-[#1e3a2f] shadow-lg transition group-hover:scale-105">
            <PlayCircle className="h-5 w-5 text-[#f0492e]" />
            Watch preview
          </span>
        </button>
      ) : null}
    </div>
  );
}

export function CourseLessonList({ course }: { course: PublicCourseDetail }) {
  const [active, setActive] = useState<PublicLessonVideo | null>(null);
  const previewCount = course.sub_chapters.reduce(
    (count, lesson) =>
      count + (lesson.videos ?? []).filter((video) => video.is_free_preview && video.video_path).length,
    0
  );

  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-xl font-extrabold text-[#1e3a2f]">Lessons</h2>
        {previewCount > 0 ? (
          <p className="text-sm font-semibold text-[#f0492e]">
            {previewCount} free {previewCount === 1 ? "preview" : "previews"} available
          </p>
        ) : null}
      </div>

      {course.sub_chapters.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-[#e5e7eb] bg-[#ffffff] px-6 py-10 text-center text-sm text-[#5C6B61]">
          No lessons have been added to this course yet.
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {course.sub_chapters.map((lesson, index) => (
            <div key={lesson.id} className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-4 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1e3a2f]/10 text-sm font-bold text-[#1e3a2f]">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#1e3a2f]">{lesson.title}</h3>
                  {lesson.description ? <p className="mt-1 text-sm text-[#5C6B61]">{lesson.description}</p> : null}
                </div>
              </div>

              {(lesson.videos ?? []).length > 0 ? (
                <ul className="mt-3 space-y-1 border-t border-slate-100 pt-3 sm:ml-13">
                  {(lesson.videos ?? []).map((video) => {
                    const free = video.is_free_preview && isPlayable(video.video_path);
                    const duration = formatDuration(video.duration_seconds);
                    return (
                      <li key={video.id}>
                        {free ? (
                          <button
                            type="button"
                            onClick={() => setActive(video)}
                            className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-[#f0492e]/5"
                          >
                            <PlayCircle className="h-4 w-4 shrink-0 text-[#f0492e]" />
                            <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[#1e3a2f]">
                              {video.title}
                            </span>
                            <span className="shrink-0 rounded-full bg-[#f0492e]/10 px-2 py-0.5 text-[11px] font-bold text-[#f0492e]">
                              Preview
                            </span>
                            {duration ? <span className="shrink-0 text-xs text-slate-400">{duration}</span> : null}
                          </button>
                        ) : (
                          <div className="flex items-center gap-3 px-2 py-2">
                            <Lock className="h-4 w-4 shrink-0 text-slate-300" />
                            <span className="min-w-0 flex-1 truncate text-sm text-slate-600">{video.title}</span>
                            {duration ? <span className="shrink-0 text-xs text-slate-400">{duration}</span> : null}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      )}

      {active?.video_path ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview: ${active.title}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 bg-[#1e3a2f] px-4 py-3 text-white">
              <p className="min-w-0 truncate text-sm font-bold">
                Free preview · {active.title}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-lg p-1.5 hover:bg-white/10"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video">
              <PreviewPlayer
                key={active.id}
                url={active.video_path}
                title={active.title}
                poster={active.thumbnail_url}
                autoplay
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
