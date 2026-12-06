import { HomeCoursesSection } from "@/components/home-courses-section";
import { HomeHero } from "@/components/home-hero";
import { HomeLandingSections } from "@/components/home-landing-sections";
import { listPublishedCourses } from "@/lib/courses";

export default async function Home() {
  const initialCourses = await listPublishedCourses(7, "latest");

  return (
    <main className="flex-1 bg-[#efe9dd]">
      <HomeHero />
      <HomeCoursesSection initialCourses={initialCourses} initialSort="latest" />
      <HomeLandingSections />
    </main>
  );
}
