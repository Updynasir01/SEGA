import type { Metadata } from "next";
import Image from "next/image";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { BrandPlates } from "@/components/brand/brand-plates";
import { siteConfig } from "@/config/site";
import { learningAreas } from "@/lib/data/learning-areas";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SEGA's mission, vision, academic focus, and commitment to Somalia's technical capacity.",
};

const objectives = [
  "Provide accessible online education in environmental and geospatial fields.",
  "Strengthen practical skills for study, research, and professional work.",
  "Support Somalia's technical capacity through quality learning opportunities.",
  "Prepare the academy for structured courses, assessment, and future certification.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SEGA"
        title="A Somali academy for environmental and geospatial education"
        description={`${siteConfig.fullName} is an online learning academy for university students, graduates, young professionals, researchers, and environmental practitioners.`}
      />

      <section className="py-16">
        <PageContainer className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 text-base leading-8 text-muted">
            <p>
              SEGA provides practical education and professional development in
              Geographic Information Systems, remote sensing, environmental
              science, meteorology, climate data analysis, hydrology, disaster
              risk management, and related technical fields.
            </p>
            <p>
              The academy is being established as a public learning platform with
              a clear institutional identity. Course delivery, learner dashboards,
              and formal enrolment will be introduced in later development phases.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/about-landscape.jpg"
              alt="Open landscape representing environmental learning and field context"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </PageContainer>
      </section>

      <section className="bg-soft py-16">
        <PageContainer className="grid gap-8 md:grid-cols-2">
          <article className="rounded-xl bg-forest p-8 text-white">
            <Icon name="flag" className="text-amber" />
            <h2 className="mt-4 text-2xl font-semibold">Mission</h2>
            <p className="mt-4 leading-7 text-white/80">{siteConfig.mission}</p>
          </article>
          <article className="rounded-xl bg-amber p-8 text-forest">
            <Icon name="visibility" />
            <h2 className="mt-4 text-2xl font-semibold">Vision</h2>
            <p className="mt-4 leading-7 text-forest/80">{siteConfig.vision}</p>
          </article>
        </PageContainer>
      </section>

      <section className="py-16">
        <PageContainer>
          <SectionHeading title="Core objectives" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {objectives.map((objective) => (
              <li
                key={objective}
                className="flex gap-3 rounded-xl border border-line px-5 py-4 text-sm leading-6 text-muted"
              >
                <Icon name="check_circle" className="mt-0.5 text-[20px] text-climate" />
                {objective}
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section className="border-y border-line bg-soft py-16">
        <PageContainer className="max-w-3xl">
          <SectionHeading
            title="Learning philosophy"
            description="SEGA is designed around practical, structured, and accessible learning. Learners should be able to explore a subject, follow organised lessons, apply skills through assignments, and demonstrate what they have acquired."
          />
        </PageContainer>
      </section>

      <section className="py-16">
        <PageContainer>
          <SectionHeading
            title="Academic focus areas"
            description="The academy concentrates on environmental and geospatial disciplines that support Somalia's technical capacity."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {learningAreas.map((area) => (
              <article key={area.slug} className="rounded-xl border border-line p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest text-amber">
                    <Icon name={area.icon} className="text-[20px]" />
                  </span>
                  <h3 className="font-semibold text-ink">{area.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{area.description}</p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-soft py-16">
        <PageContainer>
          <SectionHeading
            eyebrow="Brand plates"
            title="Colour built in the 60-30-10 method"
            description="SEGA uses the presentation-board palette as a working system: neutral space for reading, forest for structure, and amber for emphasis."
          />
          <div className="mt-10">
            <BrandPlates />
          </div>
        </PageContainer>
      </section>

      <section className="bg-forest py-16 text-white">
        <PageContainer className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Commitment to Somalia&apos;s technical capacity
          </h2>
          <p className="mt-5 text-base leading-8 text-white/80">
            SEGA exists to make quality environmental and geospatial education
            more accessible to Somali learners. The academy will continue to
            develop courses, learning systems, and institutional collaboration in
            service of that purpose.
          </p>
        </PageContainer>
      </section>
    </>
  );
}
