"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SEGALogo } from "@/components/brand/sega-logo";
import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MainHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-forest">
      <div className="h-1 bg-amber" />
      <PageContainer className="relative flex h-[80px] items-center justify-between gap-4">
        <SEGALogo variant="dark" />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium",
                  active ? "text-amber" : "text-white/80 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href="/sign-in" variant="secondary">
            <Icon name="login" className="text-[18px]" />
            Sign In
          </ButtonLink>
          <ButtonLink href="/register" variant="accent">
            Get Started
          </ButtonLink>
        </div>
        <MobileNavigation />
      </PageContainer>
    </header>
  );
}
