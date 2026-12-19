"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const navIcons: Record<string, string> = {
  "/": "home",
  "/about": "info",
  "/courses": "school",
  "/learning-areas": "public",
  "/contact": "mail",
};

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? "close" : "menu"} />
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {open ? (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full border-b border-white/10 bg-forest px-5 py-5"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium",
                    active ? "bg-white/10 text-amber" : "text-white hover:bg-white/10",
                  )}
                  onClick={() => setOpen(false)}
                >
                  <Icon name={navIcons[item.href] ?? "chevron_right"} className="text-[20px]" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid gap-2">
            <ButtonLink href="/sign-in" variant="secondary" onClick={() => setOpen(false)}>
              Sign In
            </ButtonLink>
            <ButtonLink href="/register" variant="accent" onClick={() => setOpen(false)}>
              Get Started
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </div>
  );
}
