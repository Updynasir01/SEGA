import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for using the SEGA public academy website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="Terms for using the public website of the Somali Environmental and Geospatial Academy."
      />
      <section className="py-16">
        <PageContainer className="max-w-3xl">
          <div className="space-y-5 text-base leading-8 text-muted">
            <p>
              These terms apply to the public website of {siteConfig.fullName}.
              By using the site, you agree to use it for lawful educational and
              informational purposes.
            </p>
            <p>
              Course outlines, sample catalogue records, and public pages are
              provided for information. They do not constitute a confirmed offer of
              enrolment, accreditation, or certification unless SEGA publishes that
              information explicitly.
            </p>
            <p>
              Website content may be updated as the academy develops. Formal learner
              terms will be published before enrolment and paid services begin.
            </p>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
