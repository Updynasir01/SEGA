import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { Course } from "@/types/course";

const availabilityLabel: Record<Course["availability"], string> = {
  open: "Open",
  upcoming: "Upcoming",
  closed: "Closed",
};

const levelLabel: Record<Course["level"], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export function CourseCard({
  course,
  priority = false,
}: {
  course: Course;
  priority?: boolean;
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_10px_30px_rgba(6,78,74,0.06)]">
      <div className="relative aspect-[16/10] bg-soft">
        <Image
          src={course.imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
        />
        <span className="absolute top-3 left-3 rounded-md bg-forest px-2.5 py-1 text-xs font-semibold text-white">
          {course.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold tracking-wide text-amber uppercase">
          {course.isSample ? "Development sample" : availabilityLabel[course.availability]}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-ink">{course.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">
          {course.shortDescription}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-start gap-2">
            <Icon name="signal_cellular_alt" className="mt-0.5 text-[18px] text-climate" />
            <div>
              <dt className="text-muted">Level</dt>
              <dd className="font-medium text-ink">{levelLabel[course.level]}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Icon name="schedule" className="mt-0.5 text-[18px] text-climate" />
            <div>
              <dt className="text-muted">Duration</dt>
              <dd className="font-medium text-ink">{course.duration}</dd>
            </div>
          </div>
          <div className="col-span-2 flex items-start gap-2">
            <Icon name="person" className="mt-0.5 text-[18px] text-climate" />
            <div>
              <dt className="text-muted">Instructor</dt>
              <dd className="font-medium text-ink">
                {course.instructorName ?? "Instructor to be announced"}
              </dd>
            </div>
          </div>
        </dl>
        <ButtonLink href={`/courses/${course.slug}`} className="mt-5 w-full" icon="arrow_forward">
          View Course
        </ButtonLink>
      </div>
    </article>
  );
}
