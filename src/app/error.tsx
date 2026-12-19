"use client";

import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="py-24">
      <PageContainer className="max-w-xl text-center">
        <h1 className="text-3xl font-semibold text-ink">Something went wrong</h1>
        <p className="mt-4 text-muted">
          The page could not be loaded. Please try again.
        </p>
        <div className="mt-8">
          <Button onClick={reset}>Try again</Button>
        </div>
      </PageContainer>
    </section>
  );
}
