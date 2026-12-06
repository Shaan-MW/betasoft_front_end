import { Suspense } from "react";
import { HomeCoursesSection } from "@/components/home-courses-section";
import { HomeHero } from "@/components/home-hero";
import { HomeLandingSections } from "@/components/home-landing-sections";
import { listPublishedCourses } from "@/lib/courses";

async function HomeCourses() {
  const initialCourses = await listPublishedCourses(7, "latest");
  return <HomeCoursesSection initialCourses={initialCourses} initialSort="latest" />;
}

function HomeCoursesFallback() {
  return (
    <section className="bg-[#efe9dd] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-3xl">
          Featured courses
        </h2>
        <p className="mt-6 text-sm text-[#5C6B61]">Loading courses…</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="flex-1 bg-[#efe9dd]">
      <HomeHero />
      <Suspense fallback={<HomeCoursesFallback />}>
        <HomeCourses />
      </Suspense>
      <HomeLandingSections />
    </main>
  );
}
