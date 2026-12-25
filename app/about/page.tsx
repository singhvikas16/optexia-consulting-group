import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";
import { company, differentiators, leadership, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Optexia Consulting Group was founded by operating executives who have run the supply chains, built the packaging lines, and operated the restaurants.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Optexia"
        title="Operators, not theorists."
        lead="Optexia was established by operating executives with backgrounds in supply chains, packaging engineering, capital programs, enterprise technology, and restaurant management. We have actually done the work we advise on."
      />

      {/* Intro + stats */}
      <section className="bg-paper">
        <div className="shell grid grid-cols-1 gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <p className="eyebrow">
              Who we are
            </p>
            <h2 className="section-title mt-5">
              Most consultancies tell you what to do. We have actually done it.
            </h2>
            <div className="mt-6 space-y-4 text-pretty text-lg leading-relaxed text-ink-muted">
              <p>
                {company.name} brings together operators who have carried the P&amp;L,
                run the plant, and answered for the result. We take on a deliberately
                limited number of engagements so the senior people you meet are the
                people who do the work.
              </p>
              <p>
                Our core belief is simple: advice is only as good as the results it
                produces. So we stay through implementation, transfer capability to
                your teams, and leave the organization stronger than we found it.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {stats.map((s) => (
                <div key={s.label} className="bg-paper-soft p-6">
                  <p className="font-display text-3xl font-semibold tracking-tight text-teal-600">
                    {s.value}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-navy-950 text-white">
        <div className="shell py-20 lg:py-28">
          <p className="eyebrow-dark">
            What sets us apart
          </p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Four things we don&apos;t compromise on.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {differentiators.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 70}>
                <div className="h-full bg-navy-950 p-8">
                  <span className="font-display text-sm font-semibold text-brand-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our experts */}
      <section id="experts" className="scroll-mt-28 bg-paper">
        <div className="shell py-20 lg:py-28">
          <p className="eyebrow">Our experts</p>
          <h2 className="section-title mt-5">The people behind the work</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Our partners and principals have spent their careers inside plants,
            supplier networks, and boardrooms. That experience shapes every
            engagement we lead. Six partners. More than 85 years of combined
            operating experience across supply chain, packaging, project delivery,
            technology, and hospitality.
          </p>
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {leadership.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={(i % 2) * 70}>
                  <div className="card-soft h-full rounded-2xl border border-line bg-paper-soft p-7 transition-[transform,border-color,box-shadow] duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-teal-500/50 hover:shadow-[0_18px_40px_-20px_rgba(8,19,38,0.35)]">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-base font-semibold text-brand-400">
                        {p.initials}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-medium text-ink">{p.name}</h3>
                        <p className="text-sm font-medium text-teal-600">
                          {p.role} — {p.focus}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">{p.bio}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section className="bg-paper-muted">
        <div className="shell py-20 lg:py-24">
          <div id="careers" className="scroll-mt-28 overflow-hidden rounded-3xl bg-navy-950 p-8 text-white sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="eyebrow-dark">
                  Careers
                </p>
                <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Do the best work of your career.
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-white/65">
                  We hire operators who would rather solve the problem than protect
                  the slide. If that sounds like you, we&apos;d love to talk.
                </p>
              </div>
              <div className="lg:justify-self-end">
                <Link href="/contact" className="btn-brand">
                  Get in touch
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
