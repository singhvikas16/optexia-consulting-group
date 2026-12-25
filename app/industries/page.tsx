import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CardGrid } from "@/components/sections/CardGrid";
import { ArrowRight } from "@/components/Icons";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Operator experience across food & beverage, pharma & life sciences, CPG, retail & e-commerce, hospitality, information technology, and more.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumb="Industries"
        eyebrow="Industries"
        title="We know your floor — not just the playbook"
        lead="Every industry has its own economics, regulations, and rhythms. We pair operator experience with sector fluency where packaging, supply chains, assets, and execution decide the outcome."
      />

      <section className="bg-paper">
        <div className="shell py-16 lg:py-24">
          <CardGrid items={industries} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-paper">
        <div className="shell pb-16 lg:pb-24">
          <div className="rounded-3xl bg-navy-950 px-6 py-16 text-center sm:px-10 lg:py-20">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to move from insight to action?
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-white/65">
              Tell us about your challenge and we&apos;ll connect you with the right team
              within one business day.
            </p>
            <Link href="/contact" className="btn-brand mx-auto mt-8 inline-flex">
              Start the conversation
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
