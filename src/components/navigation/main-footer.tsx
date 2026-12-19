import Link from "next/link";
import { SEGALogo } from "@/components/brand/sega-logo";
import { PageContainer } from "@/components/layout/page-container";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { learningAreas } from "@/lib/data/learning-areas";

export function MainFooter() {
  return (
    <footer className="mt-auto bg-forest text-white">
      <div className="h-1.5 bg-amber" />
      <PageContainer className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <SEGALogo variant="dark" />
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/75">
            {siteConfig.fullName}. Practical online education in environmental
            and geospatial fields.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] uppercase">
            Quick links
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-amber">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/sign-in" className="hover:text-amber">
                Sign In
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] uppercase">
            Learning areas
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {learningAreas.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/learning-areas#${area.slug}`}
                  className="hover:text-amber"
                >
                  {area.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] uppercase">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <Icon name="public" className="text-[18px] text-amber" />
              Somalia
            </li>
            {siteConfig.contactEmail ? (
              <li className="flex items-center gap-2">
                <Icon name="mail" className="text-[18px] text-amber" />
                <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-amber">
                  {siteConfig.contactEmail}
                </a>
              </li>
            ) : (
              <li className="flex items-center gap-2">
                <Icon name="mail" className="text-[18px] text-amber" />
                Use the contact form for enquiries.
              </li>
            )}
            <li>
              <Link href="/contact" className="inline-flex items-center gap-2 hover:text-amber">
                Contact SEGA
                <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-sm leading-6 text-white/70">
            Official social profiles will be published here when they are confirmed.
          </p>
        </div>
      </PageContainer>

      <div className="border-t border-white/10">
        <PageContainer className="flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.fullName}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-amber">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-amber">
              Terms and Conditions
            </Link>
          </div>
        </PageContainer>
      </div>
    </footer>
  );
}
