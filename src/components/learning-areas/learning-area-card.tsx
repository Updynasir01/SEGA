import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { LearningArea } from "@/lib/data/learning-areas";

type LearningAreaCardProps = {
  area: LearningArea;
  courseCount?: number;
};

export function LearningAreaCard({ area, courseCount }: LearningAreaCardProps) {
  return (
    <article className="group rounded-xl border border-line bg-white p-6 shadow-[0_10px_30px_rgba(6,78,74,0.05)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-forest text-amber">
        <Icon name={area.icon} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-ink">{area.title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{area.shortDescription}</p>
      {typeof courseCount === "number" ? (
        <p className="mt-4 text-sm text-muted">
          {courseCount} related {courseCount === 1 ? "course" : "courses"}
        </p>
      ) : null}
      <Link
        href={`/courses?category=${area.categorySlug}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-forest hover:text-teal"
      >
        Explore courses
        <Icon name="arrow_forward" className="text-[16px]" />
      </Link>
    </article>
  );
}
