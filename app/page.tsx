import { Hero } from "@/components/sections/Hero";
import { CardGrid } from "@/components/sections/CardGrid";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Stats } from "@/components/sections/Stats";
import { Differentiators } from "@/components/sections/Differentiators";
import { Approach } from "@/components/sections/Approach";
import { InsightsPreview } from "@/components/sections/InsightsPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { Partners } from "@/components/sections/Partners";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";
import Link from "next/link";
import { capabilities, industries } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Capabilities */}
      <section className="bg-paper">
        <div className="shell py-20 lg:py-28">
          <SectionIntro
            eyebrow="Capabilities"
            title="From the loading dock to the boardroom — we deliver."
            description="Eight operator-led practices that combine to fix the problem, not just diagnose it."
            linkHref="/capabilities"
            linkLabel="All capabilities"
          />
          <div className="mt-12">
            <CardGrid items={capabilities} />
          </div>
        </div>
      </section>

      <Stats />

      <Differentiators />

      <Approach />

      {/* Industries */}
      <section className="bg-paper">
        <div className="shell py-20 lg:py-28">
          <SectionIntro
            eyebrow="Industries"
            title="Deep experience where operations make or break the business."
            description="From food & beverage to pharma to hospitality — we know the realities of your floor, your supply chain, and your margins."
            linkHref="/industries"
            linkLabel="All industries"
          />
          <div className="mt-12">
            <CardGrid items={industries} />
          </div>
        </div>
      </section>

      <Testimonials />

      <Partners />

      <InsightsPreview />

      {/* Careers band */}
      <section className="bg-navy-900 text-white">

        <div className="shell py-20 lg:py-24">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow-dark">
                  Careers
                </p>
                <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem]">
                  Build your career with operators who have done the work
                </h2>
                <p className="mt-5 max-w-xl text-pretty leading-relaxed text-white/65">
                  We hire curious, rigorous people who would rather solve the problem
                  than protect the slide. Join a team where senior talent does the
                  work and the outcome is the scoreboard.
                </p>
              </div>
              <div className="lg:col-span-4 lg:justify-self-end">
                <Link href="/about#careers" className="btn-brand">
                  Explore careers
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
