import { CourseCard } from "@/components/courses/course-card";
import type { Course } from "@/types/course";

export function CourseGrid({ courses }: { courses: Course[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((course, index) => (
        <CourseCard key={course.id} course={course} priority={index === 0} />
      ))}
    </div>
  );
}
