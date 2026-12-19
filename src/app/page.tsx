import Image from "next/image";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { CourseGrid } from "@/components/courses/course-grid";
import { SampleBanner } from "@/components/courses/sample-banner";
import { LearningAreaCard } from "@/components/learning-areas/learning-area-card";
import { ButtonLink, PrimaryButton, SecondaryButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingState } from "@/components/ui/loading-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedCourses } from "@/lib/db/queries";
import { learningAreas } from "@/lib/data/learning-areas";

const strengths = [
  {
    icon: "handshake",
    title: "Practical learning",
    description:
      "Courses are designed around applied skills that learners can use in study, research, and professional work.",
  },
  {
    icon: "devices",
    title: "Online accessibility",
    description:
      "Learn through a structured online academy that can be accessed from different locations and schedules.",
  },
  {
    icon: "public",
    title: "Somalia-focused case studies",
    description:
      "Learning is grounded in environmental and geospatial challenges relevant to Somalia and the Horn of Africa.",
  },
  {
    icon: "work",
    title: "Professional development",
    description:
      "SEGA supports university students, graduates, and practitioners building technical capacity.",
  },
  {
    icon: "travel_explore",
    title: "Environmental and geospatial skills",
    description:
      "The academy focuses on GIS, remote sensing, climate, hydrology, and disaster risk management.",
  },
];

const approach = [
  { icon: "explore", label: "Explore courses." },
  { icon: "app_registration", label: "Register for a course." },
  { icon: "menu_book", label: "Learn through structured lessons." },
  { icon: "assignment", label: "Complete practical assignments." },
  { icon: "workspace_premium", label: "Demonstrate acquired skills." },
];

async function FeaturedCourses() {
  const catalog = await getFeaturedCourses();

  return (
    <div className="space-y-6">
      {catalog.source === "sample" ? <SampleBanner /> : null}
      {catalog.courses.length > 0 ? (
        <CourseGrid courses={catalog.courses} />
      ) : (
        <EmptyState
          title="Featured courses will appear here"
          description="Published courses will be listed once they are available in the academy catalogue."
          icon="school"
        />
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest text-white">
        <PageContainer className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-amber uppercase">
              Somali Environmental & Geospatial Academy
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight md:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              Building Skills for a Sustainable and Resilient Somalia.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
              Learn GIS, environmental science, climate data, and geospatial
              technologies through practical online education designed for
              Somalia&apos;s future.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="/courses" size="lg">
                Explore Courses
              </PrimaryButton>
              <ButtonLink href="/about" variant="secondary" size="lg" icon="arrow_forward">
                Discover SEGA
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-5 -right-3 hidden h-20 w-20 bg-amber md:block" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
              <Image
                src="/images/hero-earth.jpg"
                alt="Earth from space, with Africa visible across the centre of the globe"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-white">
        <div className="grid lg:grid-cols-[6fr_3fr_1.2fr]">
          <div className="bg-white px-5 py-10 sm:px-8 lg:px-12">
            <p className="text-sm font-semibold tracking-[0.16em] text-climate uppercase">
              60% Neutral
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-ink">
              Open space for study
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
              Course outlines, learning areas, and academy information sit on a
              calm white and stone canvas.
            </p>
          </div>
          <div className="bg-forest px-5 py-10 text-white sm:px-8">
            <p className="text-sm font-semibold tracking-[0.16em] text-amber uppercase">
              30% Forest
            </p>
            <h2 className="mt-3 text-2xl font-semibold">Academy identity</h2>
            <p className="mt-3 text-sm leading-7 text-white/75">
              Deep teal from the SEGA mark holds navigation, introductions, and
              institutional sections.
            </p>
          </div>
          <div className="bg-amber px-5 py-10 text-forest sm:px-8">
            <p className="text-sm font-semibold tracking-[0.16em] uppercase">10% Amber</p>
            <h2 className="mt-3 text-2xl font-semibold">Next step</h2>
            <p className="mt-3 text-sm leading-7 text-forest/80">
              Amber marks the action that moves a learner forward.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <PageContainer>
          <SectionHeading
            eyebrow="Learning areas"
            title="Academic areas for environmental and geospatial practice"
            description="SEGA focuses on disciplines that strengthen technical capacity for mapping, monitoring, climate intelligence, and risk reduction."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {learningAreas.map((area) => (
              <LearningAreaCard key={area.slug} area={area} />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-soft py-20">
        <PageContainer>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured courses"
              title="Start with selected learning opportunities"
              description="Browse course outlines prepared for the academy catalogue. Live offerings will appear here once they are published."
            />
            <SecondaryButton href="/courses" icon="arrow_forward">
              View all courses
            </SecondaryButton>
          </div>
          <div className="mt-10">
            <Suspense fallback={<LoadingState label="Loading featured courses" />}>
              <FeaturedCourses />
            </Suspense>
          </div>
        </PageContainer>
      </section>

      <section className="bg-forest py-20 text-white">
        <PageContainer>
          <SectionHeading
            eyebrow="Why SEGA"
            title="A focused academy for practical technical education"
            description="The platform is being built as a professional learning institution, with clear academic direction and room to grow."
            tone="dark"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {strengths.map((item) => (
              <div key={item.title} className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber text-forest">
                  <Icon name={item.icon} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="py-20">
        <PageContainer>
          <SectionHeading
            eyebrow="Learning approach"
            title="A clear path from discovery to demonstrated skill"
            description="SEGA is designed so learners can move through a structured academic journey."
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {approach.map((step, index) => (
              <li key={step.label} className="rounded-xl border border-line bg-white p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-forest text-amber">
                  <Icon name={step.icon} />
                </div>
                <p className="mt-4 text-sm font-semibold text-amber">0{index + 1}</p>
                <p className="mt-2 text-sm font-medium leading-6 text-ink">{step.label}</p>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      <section className="bg-soft py-20">
        <PageContainer className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/collaboration.jpg"
              alt="Green highland landscape representing environmental collaboration and field learning"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Collaboration"
              title="Working with institutions, researchers, and technical experts"
              description="SEGA welcomes future collaboration with universities, research institutions, environmental organisations, and specialists who share a commitment to practical education."
            />
            <p className="mt-5 text-sm leading-7 text-muted">
              Partnerships will be announced only after formal agreement. Organisations
              are not presented here as confirmed partners.
            </p>
            <div className="mt-8">
              <SecondaryButton href="/contact" icon="arrow_forward">
                Discuss collaboration
              </SecondaryButton>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-amber py-16 text-forest">
        <PageContainer className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Start Building Your Future with SEGA.
            </h2>
            <p className="mt-3 max-w-xl text-forest/80">
              Explore the academy&apos;s learning areas and course catalogue.
            </p>
          </div>
          <ButtonLink href="/courses" size="lg" icon="arrow_forward">
            Explore Learning Opportunities
          </ButtonLink>
        </PageContainer>
      </section>
    </>
  );
}
