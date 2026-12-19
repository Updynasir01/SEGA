import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { SignInForm } from "@/components/forms/sign-in-form";
import { SEGAMark } from "@/components/brand/sega-logo";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to the Somali Environmental & Geospatial Academy.",
};

export default function SignInPage() {
  return (
    <section className="bg-soft py-16">
      <PageContainer className="max-w-md">
        <div className="rounded-xl border border-line bg-white p-6 shadow-[0_10px_30px_rgba(6,78,74,0.06)] md:p-8">
          <SEGAMark variant="light" />
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">Sign in</h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Access to learner, instructor, and administrator areas will be enabled
            after authentication is completed in the next phase.
          </p>
          <div className="mt-8">
            <SignInForm />
          </div>
          <p className="mt-6 text-sm text-muted">
            Need an account?{" "}
            <Link href="/register" className="font-semibold text-forest hover:text-teal">
              Register
            </Link>
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
