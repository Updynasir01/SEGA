import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { SampleBanner } from "@/components/courses/sample-banner";
import { ButtonLink, PrimaryButton, SecondaryButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { LoadingState } from "@/components/ui/loading-state";
import { getCourseBySlug } from "@/lib/db/queries";

type CourseDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

const levelLabel = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
} as const;

const availabilityLabel = {
  open: "Open",
  upcoming: "Upcoming",
  closed: "Closed",
} as const;

export async function generateMetadata({
  params,
}: CourseDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { course } = await getCourseBySlug(slug);

  if (!course) {
    return { title: "Course not found" };
  }

  return {
    title: course.title,
    description: course.shortDescription,
    openGraph: {
      title: course.title,
      description: course.shortDescription,
      images: [{ url: course.imageUrl, alt: course.title }],
    },
  };
}

async function CourseDetails({ params }: CourseDetailsPageProps) {
  const { slug } = await params;
  const { course, source } = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <section className="bg-forest py-12 text-white">
        <PageContainer className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-amber uppercase">{course.category}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">
              {course.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-white/75">
              {course.shortDescription}
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Icon name="signal_cellular_alt" className="mt-0.5 text-[20px] text-amber" />
                <div>
                  <dt className="text-sm text-white/60">Level</dt>
                  <dd className="font-medium text-white">{levelLabel[course.level]}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="schedule" className="mt-0.5 text-[20px] text-amber" />
                <div>
                  <dt className="text-sm text-white/60">Duration</dt>
                  <dd className="font-medium text-white">{course.duration}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="person" className="mt-0.5 text-[20px] text-amber" />
                <div>
                  <dt className="text-sm text-white/60">Instructor</dt>
                  <dd className="font-medium text-white">
                    {course.instructorName ?? "Instructor to be announced"}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="event_available" className="mt-0.5 text-[20px] text-amber" />
                <div>
                  <dt className="text-sm text-white/60">Availability</dt>
                  <dd className="font-medium text-white">
                    {course.isSample
                      ? "Development sample"
                      : availabilityLabel[course.availability]}
                  </dd>
                </div>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="/register">Register interest</PrimaryButton>
              <SecondaryButton href="/contact">Ask about this course</SecondaryButton>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
            <Image
              src={course.imageUrl}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
            />
          </div>
        </PageContainer>
      </section>

      {source === "sample" || course.isSample ? (
        <PageContainer className="pt-8">
          <SampleBanner />
        </PageContainer>
      ) : null}

      <section className="py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Course description</h2>
            <p className="mt-4 leading-8 text-muted">{course.description}</p>

            <h2 className="mt-10 text-2xl font-semibold text-ink">Learning outcomes</h2>
            <ul className="mt-4 space-y-3">
              {course.learningOutcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 rounded-xl border border-line px-4 py-3 text-sm leading-6 text-muted">
                  <Icon name="check_circle" className="mt-0.5 text-[20px] text-climate" />
                  {outcome}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl font-semibold text-ink">Curriculum overview</h2>
            <ol className="mt-4 space-y-4">
              {course.curriculum.map((item, index) => (
                <li key={item.title} className="rounded-lg border border-line p-5">
                  <p className="text-sm font-semibold text-climate">Module {index + 1}</p>
                  <h3 className="mt-2 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="h-fit rounded-xl bg-forest p-6 text-white">
            <Icon name="school" className="text-amber" />
            <h2 className="mt-3 text-lg font-semibold">Enrolment</h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Online enrolment, lessons, and learner progress will be added in a
              later phase. You can register interest or contact SEGA for updates.
            </p>
            <div className="mt-6 grid gap-3">
              <ButtonLink href="/register" variant="accent" icon="arrow_forward">
                Get Started
              </ButtonLink>
              <ButtonLink href="/courses" variant="secondary">
                Back to courses
              </ButtonLink>
            </div>
          </aside>
        </PageContainer>
      </section>
    </>
  );
}

export default function CourseDetailsPage({ params }: CourseDetailsPageProps) {
  return (
    <Suspense fallback={<LoadingState label="Loading course" />}>
      <CourseDetails params={params} />
    </Suspense>
  );
}
