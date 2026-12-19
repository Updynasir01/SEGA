import { PageContainer } from "@/components/layout/page-container";
import { PrimaryButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  return (
    <section className="bg-forest py-24 text-white">
      <PageContainer className="max-w-xl text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-amber text-forest">
          <Icon name="travel_explore" />
        </span>
        <p className="mt-6 text-sm font-semibold tracking-[0.18em] text-amber uppercase">
          Page not found
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          This page is not available
        </h1>
        <p className="mt-4 text-white/75">
          The page may have moved, or the course record may not be published.
        </p>
        <div className="mt-8">
          <PrimaryButton href="/">Return home</PrimaryButton>
        </div>
      </PageContainer>
    </section>
  );
}
