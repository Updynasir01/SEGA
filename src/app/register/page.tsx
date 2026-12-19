import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { RegisterForm } from "@/components/forms/register-form";
import { SEGAMark } from "@/components/brand/sega-logo";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a SEGA learner account.",
};

export default function RegisterPage() {
  return (
    <section className="bg-soft py-16">
      <PageContainer className="max-w-md">
        <div className="rounded-xl border border-line bg-white p-6 shadow-[0_10px_30px_rgba(6,78,74,0.06)] md:p-8">
          <SEGAMark variant="light" />
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">
            Create an account
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Registration is prepared for future learner access. Account creation
            will be activated in the next development phase.
          </p>
          <div className="mt-8">
            <RegisterForm />
          </div>
          <p className="mt-6 text-sm text-muted">
            Already registered?{" "}
            <Link href="/sign-in" className="font-semibold text-forest hover:text-teal">
              Sign in
            </Link>
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
