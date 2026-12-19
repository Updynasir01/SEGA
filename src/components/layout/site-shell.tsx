import { Suspense } from "react";
import { MainFooter } from "@/components/navigation/main-footer";
import { MainHeader } from "@/components/navigation/main-header";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
        <Suspense fallback={<div className="h-[84px] bg-forest" />}>
        <MainHeader />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <MainFooter />
    </>
  );
}
