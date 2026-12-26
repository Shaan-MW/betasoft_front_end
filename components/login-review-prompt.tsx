"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CourseReviewModal } from "@/components/course-review-modal";
import { currentUser } from "@/lib/admin-auth";
import { getReviewPrompt, LOGIN_REVIEW_KEY, type ReviewPrompt } from "@/lib/reviews";

export function LoginReviewPrompt() {
  const pathname = usePathname();
  const [prompt, setPrompt] = useState<ReviewPrompt | null>(null);

  useEffect(() => {
    if (pathname.includes("/learn")) {
      sessionStorage.removeItem(LOGIN_REVIEW_KEY);
      return;
    }

    if (sessionStorage.getItem(LOGIN_REVIEW_KEY) !== "1") {
      return;
    }

    let active = true;

    async function load() {
      const user = await currentUser();
      if (!active) return;

      if (!user || user.roles.includes("admin") || !user.roles.includes("student")) {
        sessionStorage.removeItem(LOGIN_REVIEW_KEY);
        return;
      }

      const next = await getReviewPrompt("login");
      if (!active) return;

      sessionStorage.removeItem(LOGIN_REVIEW_KEY);
      if (next) {
        setPrompt(next);
      }
    }

    load().catch(() => undefined);

    return () => {
      active = false;
    };
  }, [pathname]);

  if (!prompt) {
    return null;
  }

  return <CourseReviewModal prompt={prompt} onClose={() => setPrompt(null)} />;
}
