import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for the SEGA online academy.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How SEGA handles information submitted through the public academy website."
      />
      <section className="py-16">
        <PageContainer className="max-w-3xl">
          <div className="space-y-5 text-base leading-8 text-muted">
            <p>
              {siteConfig.fullName} respects the privacy of visitors and future
              learners. This page describes how information submitted through the
              public website is handled.
            </p>
            <p>
              Contact form submissions may include a name, email address, subject,
              and message. When the academy database is configured, these details
              are stored so the team can respond to the enquiry.
            </p>
            <p>
              SEGA does not sell personal information. Account, enrolment, and
              learning records will be covered by an updated policy when those
              services are introduced.
            </p>
            <p>For privacy questions, please use the contact form.</p>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
