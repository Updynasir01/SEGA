import type { Metadata } from "next";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { CourseFilters } from "@/components/courses/course-filters";
import { CourseGrid } from "@/components/courses/course-grid";
import { SampleBanner } from "@/components/courses/sample-banner";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingState } from "@/components/ui/loading-state";
import { getCourseCatalog } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Search and filter SEGA courses in GIS, environmental science, climate, hydrology, and disaster risk management.",
};

type CoursesPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    level?: string;
    availability?: string;
  }>;
};

async function CourseCatalog({
  searchParams,
}: {
  searchParams: CoursesPageProps["searchParams"];
}) {
  const params = await searchParams;
  const catalog = await getCourseCatalog({
    query: params.q,
    category: params.category,
    level: params.level,
    availability: params.availability,
  });

  if (catalog.source === "empty") {
    return (
      <EmptyState
        title="No published courses yet"
        description="The course catalogue is connected, but no courses have been published. Please check back later."
        icon="school"
      />
    );
  }

  if (catalog.courses.length === 0) {
    return (
      <EmptyState
        title="No courses match these filters"
        description="Try a different title, category, level, or availability."
        icon="search_off"
      />
    );
  }

  return (
    <div className="space-y-6">
      {catalog.source === "sample" ? <SampleBanner /> : null}
      <CourseGrid courses={catalog.courses} />
    </div>
  );
}

export default function CoursesPage({ searchParams }: CoursesPageProps) {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Discover learning opportunities"
        description="Search by title and filter by category, level, and availability."
      />
      <section className="py-12">
        <PageContainer className="space-y-8">
          <Suspense fallback={<LoadingState label="Loading filters" />}>
            <CourseFilters />
          </Suspense>
          <Suspense fallback={<LoadingState label="Loading courses" />}>
            <CourseCatalog searchParams={searchParams} />
          </Suspense>
        </PageContainer>
      </section>
    </>
  );
}
