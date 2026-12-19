import { PageContainer } from "@/components/layout/page-container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-forest py-16 text-white md:py-20">
      <PageContainer>
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-amber uppercase">
            {eyebrow}
          </p>
          <div className="mt-4 h-1 w-16 bg-amber" />
          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/75">{description}</p>
        </div>
      </PageContainer>
    </section>
  );
}
