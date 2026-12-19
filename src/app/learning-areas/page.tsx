import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { SampleBanner } from "@/components/courses/sample-banner";
import { Icon } from "@/components/ui/icon";
import { LoadingState } from "@/components/ui/loading-state";
import { ButtonLink } from "@/components/ui/button";
import { getCourseCatalog, getCoursesByCategory } from "@/lib/db/queries";
import { learningAreas } from "@/lib/data/learning-areas";

export const metadata: Metadata = {
  title: "Learning Areas",
  description:
    "Explore SEGA learning areas in GIS, environmental science, climate, hydrology, and disaster risk management.",
};

async function CatalogNotice() {
  const catalog = await getCourseCatalog();

  if (catalog.source !== "sample") {
    return null;
  }

  return <SampleBanner />;
}

async function AreaCourses({ categorySlug }: { categorySlug: string }) {
  const catalog = await getCoursesByCategory(categorySlug);

  if (catalog.courses.length === 0) {
    return (
      <p className="text-sm text-muted">
        Related courses will appear here when they are published.
      </p>
    );
  }

  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {catalog.courses.map((course) => (
        <li key={course.id}>
          <Link
            href={`/courses/${course.slug}`}
            className="block rounded-lg border border-line px-4 py-4 hover:bg-soft"
          >
            <p className="font-medium text-ink">{course.title}</p>
            <p className="mt-1 text-sm text-muted">{course.shortDescription}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function LearningAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Learning areas"
        title="Academic disciplines at SEGA"
        description="Each learning area introduces a field of study and connects learners to related courses in the academy catalogue."
      />

      <PageContainer className="pt-8">
        <Suspense fallback={null}>
          <CatalogNotice />
        </Suspense>
      </PageContainer>

      <div className="py-8">
        {learningAreas.map((area) => (
          <section
            key={area.slug}
            id={area.slug}
            className="border-b border-line py-12 last:border-b-0"
          >
            <PageContainer>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-forest text-amber">
                    <Icon name={area.icon} />
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold text-ink">{area.title}</h2>
                  <p className="mt-3 leading-7 text-muted">{area.description}</p>
                </div>
                <ButtonLink href={`/courses?category=${area.categorySlug}`} variant="outline" icon="arrow_forward">
                  Explore courses
                </ButtonLink>
              </div>
              <div className="mt-8">
                <h3 className="mb-4 text-sm font-semibold tracking-wide text-muted uppercase">
                  Related courses
                </h3>
                <Suspense fallback={<LoadingState label="Loading related courses" />}>
                  <AreaCourses categorySlug={area.categorySlug} />
                </Suspense>
              </div>
            </PageContainer>
          </section>
        ))}
      </div>
    </>
  );
}
