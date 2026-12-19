import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Somali Environmental & Geospatial Academy.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with SEGA"
        description="Send a message about courses, collaboration, or general academy enquiries."
      />
      <section className="py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl border border-line p-6 shadow-[0_10px_30px_rgba(6,78,74,0.05)] md:p-8">
            <h2 className="text-xl font-semibold text-ink">Send a message</h2>
            <p className="mt-2 mb-6 text-sm leading-6 text-muted">
              All fields are required. Messages are stored securely when the database is configured.
            </p>
            <ContactForm />
          </div>
          <aside className="h-fit rounded-xl bg-forest p-6 text-white md:p-8">
            <h2 className="text-xl font-semibold">Contact information</h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="flex items-center gap-2 font-medium">
                  <Icon name="account_balance" className="text-[18px] text-amber" />
                  Institution
                </dt>
                <dd className="mt-1 text-white/75">{siteConfig.fullName}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-medium">
                  <Icon name="public" className="text-[18px] text-amber" />
                  Location
                </dt>
                <dd className="mt-1 text-white/75">Somalia</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-medium">
                  <Icon name="mail" className="text-[18px] text-amber" />
                  Email
                </dt>
                <dd className="mt-1 text-white/75">
                  {siteConfig.contactEmail ? (
                    <a href={`mailto:${siteConfig.contactEmail}`} className="text-amber hover:text-white">
                      {siteConfig.contactEmail}
                    </a>
                  ) : (
                    "A public email address will be published here. Please use the contact form."
                  )}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-medium">
                  <Icon name="schedule" className="text-[18px] text-amber" />
                  Response
                </dt>
                <dd className="mt-1 leading-6 text-white/75">
                  Messages are reviewed as the academy team becomes available.
                </dd>
              </div>
            </dl>
          </aside>
        </PageContainer>
      </section>
    </>
  );
}
