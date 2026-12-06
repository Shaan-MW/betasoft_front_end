import { FeaturedCourses } from "@/components/featured-courses";
import { listPublishedCourses } from "@/lib/courses";

export async function ChapterCards() {
  const courses = await listPublishedCourses(12);
  return <FeaturedCourses courses={courses} />;
}
